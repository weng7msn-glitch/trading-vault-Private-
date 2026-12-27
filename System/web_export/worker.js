const SECRET_PREFIX = "/tos-yjazccjl5q";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === SECRET_PREFIX) {
      return Response.redirect(`${url.origin}${SECRET_PREFIX}/`, 301);
    }
    if (!url.pathname.startsWith(`${SECRET_PREFIX}/`)) {
      return new Response("Not Found", { status: 404 });
    }
    return env.ASSETS.fetch(request);
  },
};
