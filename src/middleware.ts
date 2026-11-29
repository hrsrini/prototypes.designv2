import { defineMiddleware } from 'astro:middleware';

export const onRequest = defineMiddleware((ctx, next) => {
  const host = ctx.request.headers.get('host');
  if (host === 'prototypes.design') {
    const url = new URL(ctx.request.url);
    return Response.redirect(
      `https://www.prototypes.design${url.pathname}${url.search}`,
      301
    );
  }
  return next();
});
