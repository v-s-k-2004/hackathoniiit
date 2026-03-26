const jwt = require("jsonwebtoken");

function isLoggedIn(req, res, next) {
    const token = req.cookies.token;
    if (!token) return res.redirect("/login");

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        res.locals.user = decoded; // Available in all EJS views
        next();
    } catch (err) {
        res.clearCookie("token");
        res.redirect("/login");
    }
}

function isGuest(req, res, next) {
    const token = req.cookies.token;
    if (token) {
        try {
            jwt.verify(token, process.env.JWT_SECRET);
            return res.redirect("/home");
        } catch (_) {}
    }
    next();
}

module.exports = { isLoggedIn, isGuest };
