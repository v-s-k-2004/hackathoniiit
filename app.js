require("dotenv").config();
const express   = require("express");
const app       = express();
const cookieparser = require("cookie-parser");
const path      = require("path");

const db        = require("./config/mongoose-connection");
const authRoutes = require("./routes/auth");
const aiRoutes   = require("./routes/ai");
const { isLoggedIn, isGuest } = require("./util/auth-middleware");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieparser());
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// ─── Auth Routes ───────────────────────────────────────────────────────────────
app.use("/", authRoutes);
app.use("/ai", aiRoutes);

// ─── Page Routes ──────────────────────────────────────────────────────────────
app.get("/", (req, res) => res.redirect("/login"));

app.get("/login",    isGuest,    (req, res) => res.render("login",    { error: null, success: null, email: '' }));
app.get("/register", isGuest,    (req, res) => res.render("register", { error: null, success: null }));

app.get("/home",        isLoggedIn, (req, res) => res.render("home",        { user: req.user }));
app.get("/mycourse",    isLoggedIn, (req, res) => res.render("mycourse",    { user: req.user }));
app.get("/aitutor",     isLoggedIn, (req, res) => res.render("aitutor",     { user: req.user }));
app.get("/userprofile", isLoggedIn, (req, res) => res.render("userprofile", { user: req.user }));
app.get("/certificates",isLoggedIn, (req, res) => res.render("certificates",{ user: req.user }));
app.get("/settings",    isLoggedIn, (req, res) => res.render("settings",    { user: req.user, error: req.query.error || null, success: req.query.success || null }));

// ─── Start Server ─────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 VSK Institutions running on http://localhost:${PORT}`);
});
