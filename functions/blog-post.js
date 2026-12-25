const BLOG_POST_REDIRECTS = new Map([
  ['1', '/articles/buying-comfortable-sofa-guide'],
  ['2', '/articles/matching-sofa-with-home-decor'],
  ['3', '/articles/fabric-sofa-care-guide'],
  ['4', '/articles/coffee-table-living-room-guide'],
]);

export function onRequest(context) {
  const requestUrl = new URL(context.request.url);
  const id = (requestUrl.searchParams.get('id') || '').trim();
  const targetPath = BLOG_POST_REDIRECTS.get(id) ?? '/blog';
  const targetUrl = new URL(targetPath, context.request.url);

  return Response.redirect(targetUrl.toString(), 301);
}
