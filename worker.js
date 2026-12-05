const MAIN_ORIGIN = 'https://blog.liyp.dev';

// 子域名首页直接展示对应页面；新增子域名时只需在这里增加映射。
const SUBDOMAIN_PAGES = new Map([
  ['nav.liyp.dev', '/nav/'],
]);

function isDocumentRequest(request) {
  const destination = request.headers.get('Sec-Fetch-Dest');
  if (destination) return destination === 'document';
  return (request.headers.get('Accept') || '').includes('text/html');
}

function useMainOrigin(element, attribute) {
  const value = element.getAttribute(attribute);
  // 保留页内锚点、协议相对地址和站外地址，只接管站内绝对路径。
  if (value?.startsWith('/')) element.setAttribute(attribute, MAIN_ORIGIN + value);
}

function rewriteInternalLinks(response) {
  const rewriter = new HTMLRewriter().on('a', {
    element(element) {
      useMainOrigin(element, 'href');
    },
  });

  // HTML 改写后，原静态文件的长度与强校验值不再适用。
  const body = new Response(response.body, response);
  body.headers.delete('Content-Length');
  body.headers.delete('ETag');
  return rewriter.transform(body);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const target = SUBDOMAIN_PAGES.get(url.hostname);

    if (!target) return env.ASSETS.fetch(request);

    if (url.pathname === '/') {
      const pageUrl = new URL(target + url.search, url);
      const response = await env.ASSETS.fetch(new Request(pageUrl, request));
      const contentType = response.headers.get('Content-Type') || '';
      if (!response.ok || !contentType.includes('text/html')) return response;
      return rewriteInternalLinks(response);
    }

    // 页面跳转回主站；资源、搜索索引等后台请求仍由当前 Worker 提供。
    if (isDocumentRequest(request)) {
      return Response.redirect(MAIN_ORIGIN + url.pathname + url.search, 302);
    }

    return env.ASSETS.fetch(request);
  },
};
