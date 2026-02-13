const proxy = require("express-http-proxy");

function authRoute(app, target) {
  app.use(
    "/auth",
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

module.exports = authRoute;
