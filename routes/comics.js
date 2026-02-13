const proxy = require("express-http-proxy");

function comicRoute(app, target) {
  app.use(
    "/comic",
    proxy(target, {
      proxyReqPathResolver: (req) => {
        return req.originalUrl;
      },
      proxyReqOptDecorator: (proxyReqOpts, srcReq) => {
        console.log("Proxying:", srcReq.method, srcReq.originalUrl);
        return proxyReqOpts;
      },
    }),
  );
}

module.exports = comicRoute;
