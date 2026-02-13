const controller = require("../controllers/loanController");
const { verifyToken, isAdmin } = require("../middlewares/authJwt");

module.exports = function (app) {
    app.use(function (req, res, next) {
        res.header(
            "Access-Control-Allow-Headers",
            "x-access-token, Origin, Content-Type, Accept"
        );
        next();
    });

    // User Routes
    app.post("/api/loans/cart", [verifyToken], controller.addToCart);
    app.get("/api/loans/cart", [verifyToken], controller.getCart);
    app.delete("/api/loans/cart/:bookId", [verifyToken], controller.removeFromCart);
    app.post("/api/loans/submit", [verifyToken], controller.submitLoan);
    app.get("/api/loans/my", [verifyToken], controller.getMyLoans);

    // Admin Routes
    app.get("/api/admin/loans", [verifyToken, isAdmin], controller.getPendingLoans);
    app.put("/api/admin/loans/:id/approve", [verifyToken, isAdmin], controller.approveLoan);
    app.put("/api/admin/loans/:id/reject", [verifyToken, isAdmin], controller.rejectLoan);
    app.put("/api/admin/loans/:id/return", [verifyToken, isAdmin], controller.returnLoan);
};
