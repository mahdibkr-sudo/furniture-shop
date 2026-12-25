const PRODUCT_REDIRECTS = {
  '1': '/products/mochi-sofa',
  '2': '/products/radis-sofa',
  '3': '/products/l-tanish-sofa',
  '4': '/products/luna-coffee-table',
  '5': '/products/rema-coffee-table',
  '6': '/products/euphoria-sofa',
  '7': '/products/mochi-armchair',
  '8': '/products/l-tanish-armchair'
};

const ARTICLE_REDIRECTS = {
  '1': '/articles/buying-comfortable-sofa-guide',
  '2': '/articles/matching-sofa-with-home-decor',
  '3': '/articles/fabric-sofa-care-guide',
  '4': '/articles/coffee-table-living-room-guide'
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, '') || '/';

    if (path === '/product' || path === '/product.html') {
      const id = (url.searchParams.get('id') || '').trim();
      const target = PRODUCT_REDIRECTS[id] || '/#catalog';
      return Response.redirect(new URL(target, url.origin).toString(), 301);
    }

    if (path === '/blog-post' || path === '/blog-post.html') {
      const id = (url.searchParams.get('id') || '').trim();
      const target = ARTICLE_REDIRECTS[id] || '/blog';
      return Response.redirect(new URL(target, url.origin).toString(), 301);
    }

    if (path === '/tools' || path.startsWith('/tools/')) {
      return new Response('Not Found', {
        status: 404,
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'X-Robots-Tag': 'noindex, nofollow'
        }
      });
    }

    return env.ASSETS.fetch(request);
  }
};
