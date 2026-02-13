const controller = require("../controllers/bookController");
const { verifyToken, isAdmin } = require("../middlewares/authJwt");

module.exports = function (app) {
    app.use(function (req, res, next) {
        res.header(
            "Access-Control-Allow-Headers",
            "x-access-token, Origin, Content-Type, Accept"
        );
        next();
    });

    app.get("/api/books", controller.findAll);
    app.post("/api/books", [verifyToken, isAdmin], controller.create);
    app.get("/api/books/:id", controller.findOne);
    app.put("/api/books/:id", [verifyToken, isAdmin], controller.update);
    app.delete("/api/books/:id", [verifyToken, isAdmin], controller.delete);
};
