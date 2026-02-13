const usersRoute = require("./users");
const comicRoute = require("./comics");
const creatorRoute = require("./creator");
const authRoute = require("./auth");

const registerRoutes = (app, services) => {
  console.log(services, "check");
  try {
    usersRoute(app, services.users);
    authRoute(app, services.users);
    comicRoute(app, services.comic);
    creatorRoute(app, services.comic);
  } catch (error) {
    console.log(error);
  }
};

module.exports = registerRoutes;
