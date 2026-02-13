const proxy = require("express-http-proxy");

function creatorRoute(app, target) {
  app.use(
    "/creator",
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

module.exports = creatorRoute;
