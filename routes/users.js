const proxy = require("express-http-proxy");

function usersRoute(app, target) {
  app.use(
    "/users",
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

module.exports = usersRoute;
