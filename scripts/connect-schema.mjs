// Run on the final static HTML so all design families and migrated routes use
// the canonical links, headings and ordered cards the reader actually sees.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const root = path.resolve('dist');
const read = f => fs.readFileSync(f, 'utf8');

// Migrated sites retain original /best, /compare and category routes.
// Resolve family navigation and markdown links before collecting visible links for JSON-LD.
if (fs.existsSync('migration.json')) {
  const { routes, domain } = JSON.parse(read('migration.json'));
  const files = fs.readdirSync(root, { recursive: true }).filter(x => x.endsWith('.html'));
  const paths = new Set(files.map(x => '/' + x.slice(0, -5)));
  const alternatives = new Map();
  for (const target of paths) {
    const dir = target.slice(0,target.lastIndexOf('/'));
    const slug = target.slice(target.lastIndexOf('/') + 1);
    const from = [routes.kindDirs?.compare, routes.kindDirs?.best].includes(dir)
      ? '/guides/' + slug : dir === routes.categoryBase ? '/category/' + slug : null;
    if (!from || paths.has(from)) continue;
    assert(!alternatives.has(from), 'Ambiguous migrated path ' + from);
    alternatives.set(from, target);
  }
  for (const file of files) {
    const output = path.join(root,file);
    const source = read(output);
    const fixed = source.replace(/(\bhref="|"(?:url|item|@id)":")((?:https?:\/\/[^/"]+)?)(\/(?:category|guides)\/[a-z0-9-]+)(?=["?#])/g,
      (match, prefix, host, route) => {
        if (host && host !== 'https://' + domain) return match;
        return prefix + host + (alternatives.get(route) ?? route);
      });
    if (fixed !== source) fs.writeFileSync(output, fixed);
  }
}
const ld = /(<script type="application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/;
const decode = s => s.replace(/&(amp|lt|gt|quot|apos|#39|#x27|#x26|nbsp);/gi, (_, k) =>
  ({amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",'#39':"'",'#x27':"'",'#x26':'&',nbsp:' '})[k.toLowerCase()]);
const plain = s => decode(s.replace(/<[^>]*>/g,' ')).replace(/\s+/g,' ').trim();
const pages = new Map();
const count = { pages:0, articles:0, products:0, lists:0, questions:0, guidesLinked:0 };
const ref = n => ({'@id':n['@id']});
for (const rel of fs.readdirSync(root,{recursive:true})) {
  if (!/\.html$/.test(rel) || /^(404|search)\.html$/.test(rel)) continue;
  const file = path.join(root,rel);
  const html = read(file);
  const url = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  const match = html.match(ld);
  if (!url || !match || /<meta name="robots" content="noindex/.test(html)) continue;
  const doc = JSON.parse(match[2]);
  if (!Array.isArray(doc['@graph'])) continue;
  const route = new URL(url).pathname;
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] || '';
  const name = plain(main.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1] || html.match(/<title>(.*?)<\/title>/)?.[1] || '');
  if (!name || !main) continue;
  const links = Array.from(new Set([...main.matchAll(/<a\s[^>]*?\bhref="([^"]+)"/g)].map(m=>decode(m[1]))));
  pages.set(route,{file,html,url,main,name,links,doc,route});
}
// Invert genuine editorial pick lists. Link back only to guides that list
// the exact review and where the page has no such link already.
const featured = new Map();
for (const {route,doc,links,name} of pages.values()) {
  if (!route.startsWith('/guides/')) continue;
  const list = doc['@graph'].find(n=>n?.['@type']==='ItemList');
  for (const item of list?.itemListElement || []) {
    if(!item.url) continue;
    const target = new URL(item.url).pathname;
    if (!links.includes(target) || !target.startsWith('/reviews/')) continue;
    if (!featured.has(target)) featured.set(target,[]);
    featured.get(target).push({route,name});
  }
}
const escape = text=>text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
for (const {file,html,url,main,name,links,doc,route} of pages.values()) {
  const nodes = doc['@graph'];
  const get = type => nodes.find(n=>n?.['@type']===type);
  const site = get('WebSite'), org = get('Organization');
  if (!site || !org || get('WebPage') || get('CollectionPage')) continue;
  const article = get('Article'), product = get('Product'), offer = get('Offer');
  const crumbs = get('BreadcrumbList'), faq = get('FAQPage');
  const collection = /^\/(?:deals|brands|reviews|guides|best|category\/[^/]+)?$/.test(route);
  const page = { '@type':collection ? 'CollectionPage':'WebPage','@id':url+'#webpage',url,name,
    isPartOf:ref(site), publisher:ref(org), inLanguage:'en' };
  const desc = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  if (desc) page.description=decode(desc);
  if (crumbs) {
    assert(crumbs.itemListElement.length>=2,route+' breadcrumb depth');
    crumbs.itemListElement.forEach((c,i)=>assert(c.name && c.position===i+1 && (c.item || i===crumbs.itemListElement.length-1),route+' breadcrumb'));
    crumbs['@id']=url+'#breadcrumbs';
    page.breadcrumb=ref(crumbs);
  }
  if (faq) {
    faq['@id']=url+'#faq';
    faq.isPartOf=ref(page);
    page.hasPart=ref(faq);
    for (const q of faq.mainEntity) {
      assert(q.name && q.acceptedAnswer?.text,route+' incomplete FAQ');
      count.questions++;
    }
  }
  if (article) {
    assert(article.headline && article.author?.name && Date.parse(article.datePublished) && Date.parse(article.dateModified),route+' article');
    article['@id']=url+'#article';
    article.url=url;
    article.inLanguage='en';
    article.mainEntityOfPage=ref(page);
    article.isPartOf=ref(site);
    page.mainEntity=ref(article);
    page.datePublished=article.datePublished;
    page.dateModified=article.dateModified;
    count.articles++;
  }
  if (product) {
    assert(product.name && product.image && product.offers && Number(product.offers.price)>0 && /^[A-Z]{3}$/.test(product.offers.priceCurrency),route+' incomplete product offer');
    product['@id']=url+'#product';
    product.offers['@id']=url+'#price';
    page.about=ref(product);
    if(article) article.about=ref(product);
    count.products++;
  }
  if (offer) {
    offer['@id']=url+'#offer';
    page.mainEntity=ref(offer);
    if(offer.seller) {
      offer.seller['@id']=url+'#merchant';
      page.about=ref(offer.seller);
    }
  }
  let list=get('ItemList');
  // Different family homes display different selections. Never list unseen cards.
  if (route==='/' || route==='/deals') {
    const targets=links.filter(l=>route==='/' ? /^\/(reviews|guides)\//.test(l) : l.startsWith('/promo/')).map(l=>pages.get(l)).filter(Boolean);
    if(targets.length) {
      if (!list) { list={'@type':'ItemList'};nodes.push(list); }
      list.itemListElement=targets.map((t,i)=>({'@type':'ListItem',position:i+1,name:t.name,url:t.url}));
    } else if(list) { nodes.splice(nodes.indexOf(list),1);list=null; }
  }
  if(list?.itemListElement?.length) {
    list['@id']=url+'#list';
    list.numberOfItems=list.itemListElement.length;
    list.itemListElement.forEach((v,i)=>assert(v.position===i+1 && v.name && v.url,route+' list'));
    if(article) article.mentions=ref(list);
    else if(!page.mainEntity) page.mainEntity=ref(list);
    count.lists++;
  }
  const extra=(featured.get(route)||[]).filter(g=>!links.includes(g.route) && /^\/guides\/[a-z0-9-]+$/.test(g.route)).slice(0,2);
  let rendered=html;
  if(extra.length && main.includes('<section aria-labelledby="faq-h"')) {
    const nav='<nav aria-label="Buying guides featuring this product" class="section-tight"><h2>Compare our picks</h2><ul>'+extra.map(g=>'<li><a class="text-link" href="'+g.route+'">'+escape(g.name)+'</a></li>').join('')+'</ul></nav>';
    rendered=html.replace('<section aria-labelledby="faq-h"',()=>nav+'<section aria-labelledby="faq-h"');
    count.guidesLinked+=extra.length;
    links.push(...extra.map(g=>g.route));
  }
  // Wide pricing tables must scroll within the article, never widen the page.
  if (main.includes('class="specs lineup"')) {
    rendered=rendered.replace('</head>', '<style>@media(max-width:760px){main table.specs.lineup{display:block;max-width:100%;overflow-x:auto;overscroll-behavior-inline:contain}}</style></head>');
  }
  const related=links.filter(l=>l!==route && /^\/(reviews|guides|promo)\//.test(l) && pages.has(l)).slice(0,12);
  if(related.length && !collection) page.relatedLink=related.map(l=>pages.get(l).url);
  nodes.push(page);
  const json=JSON.stringify(doc).replaceAll('<','\\u003c');
  JSON.parse(json);
  fs.writeFileSync(file,rendered.replace(ld,(_,open,data,close)=>open+json+close));
  count.pages++;
}
assert(pages.has('/') && count.pages>0,'No canonical homepage in build');
console.log('Connected schema '+JSON.stringify(count));
