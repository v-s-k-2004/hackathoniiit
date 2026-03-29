const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const Student = require("../models/student-model");
const { isLoggedIn } = require("../util/auth-middleware");

// ─── POST /send-otp (disabled - just return success) ──────────────────────────
router.post("/send-otp", (req, res) => {
    res.json({ success: true });
});

// ─── POST /register ────────────────────────────────────────────────────────────
router.post("/register", async (req, res) => {
    try {
        const { firstName, lastName, email, password, role, studentId, department } = req.body;

        const existing = await Student.findOne({ email: email.toLowerCase() });
        if (existing) {
            return res.render("register", { error: "Email already registered. Please login.", success: null });
        }

        const student = new Student({
            firstName,
            lastName,
            email: email.toLowerCase(),
            password,
            role: role || "student",
            studentId: studentId || "",
            department: department || "",
            isVerified: true
        });
        await student.save();

        res.render("login", { error: null, success: "Account created! Please log in." });
    } catch (err) {
        console.error("Register error:", err);
        res.render("register", { error: "Registration failed. Try again.", success: null });
    }
});

// ─── POST /login ───────────────────────────────────────────────────────────────
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;
        const lowerEmail = email.toLowerCase();

        let student = await Student.findOne({ email: lowerEmail });

        if (!student) {
            // Automatically create a user if they don't exist
            student = new Student({
                firstName: "Guest",
                lastName: lowerEmail.split("@")[0] || "User",
                email: lowerEmail,
                password: password || "password123", // Default if blank
                role: "student",
                studentId: "GUEST-" + Math.floor(Math.random() * 10000),
                department: "General"
            });
            await student.save();
        }

        // Log in the user (any password works now)
        const token = jwt.sign(
            { id: student._id, email: student.email, firstName: student.firstName, lastName: student.lastName },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        res.cookie("token", token, { httpOnly: true, maxAge: 7 * 24 * 60 * 60 * 1000 });
        res.redirect("/home");
    } catch (err) {
        console.error("Login error:", err);
        res.render("login", { error: "Login failed. Please try again.", success: null });
    }
});

// ─── GET /logout ───────────────────────────────────────────────────────────────
router.get("/logout", (req, res) => {
    res.clearCookie("token");
    res.redirect("/login");
});

// ─── POST /change-password ───────────────────────────────────────────────────
router.post("/change-password", isLoggedIn, async (req, res) => {
    try {
        const { currentPassword, newPassword, confirmPassword } = req.body;

        if (newPassword !== confirmPassword) {
            return res.redirect("/settings?error=Passwords do not match.");
        }

        const student = await Student.findById(req.user.id);
        if (!student) return res.redirect("/login");

        const isMatch = await student.comparePassword(currentPassword);
        if (!isMatch) {
            return res.redirect("/settings?error=Incorrect current password.");
        }

        student.password = newPassword;
        await student.save();

        res.redirect("/settings?success=Password updated successfully!");
    } catch (err) {
        console.error("Change password error:", err);
        res.redirect("/settings?error=Internal server error.");
    }
});

module.exports = router;