// Shared helpers for the style families. A site's own lib decides which partner owns a product:
// product-level partners where the site has them (partnerForProduct), else the brand's partner.
import * as lib from '../lib/site.mjs';
export const partnerOf = (p) => (p ? (lib.partnerForProduct ? lib.partnerForProduct(p) : lib.partnerForBrand(p.brand)) : null);
