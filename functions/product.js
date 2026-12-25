const PRODUCT_REDIRECTS = new Map([
  ['1', '/products/mochi-sofa'],
  ['2', '/products/radis-sofa'],
  ['3', '/products/l-tanish-sofa'],
  ['4', '/products/luna-coffee-table'],
  ['5', '/products/rema-coffee-table'],
  ['6', '/products/euphoria-sofa'],
  ['7', '/products/mochi-armchair'],
  ['8', '/products/l-tanish-armchair'],
]);

export function onRequest(context) {
  const requestUrl = new URL(context.request.url);
  const id = (requestUrl.searchParams.get('id') || '').trim();
  const targetPath = PRODUCT_REDIRECTS.get(id) ?? '/#catalog';
  const targetUrl = new URL(targetPath, context.request.url);

  return Response.redirect(targetUrl.toString(), 301);
}
