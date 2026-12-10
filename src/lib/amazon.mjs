// Amazon Associates. The tag is fixed; prices and availability are never stored or shown.
export const AMAZON_TAG = 'wellworthitla-20';
export const AMAZON_DISCLOSURE = 'As an Amazon Associate we earn from qualifying purchases.';
export const amazonUrl = (asin) => `https://www.amazon.com/dp/${asin}?tag=${AMAZON_TAG}`;
