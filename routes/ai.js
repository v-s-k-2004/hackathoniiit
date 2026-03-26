const express = require("express");
const router = express.Router();
const { isLoggedIn } = require("../util/auth-middleware");

// ─── POST /ai/chat ─────────────────────────────────────────────────────────────
router.post("/chat", isLoggedIn, async (req, res) => {
    try {
        const { message, history } = req.body;
        const user = req.user;

        const systemPrompt = `You are NeuralPath, the AI Tutor for VSK Institutions — an EdTech platform. 
You are helping ${user.firstName} ${user.lastName}, a student at VSK Institutions.
You are warm, encouraging, and educational. You explain concepts clearly with examples.
You focus on: Computer Science, Machine Learning, Web Development, Data Structures, and general academics.
Always greet the student by their first name when starting a conversation.
Keep responses concise but thorough. Use emojis sparingly to be friendly.`;

        // Build messages array with history
        const messages = [];
        if (history && Array.isArray(history)) {
            history.forEach(h => messages.push(h));
        }
        messages.push({ role: "user", content: message });

        const response = await fetch("https://api.anthropic.com/v1/messages", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "x-api-key": process.env.ANTHROPIC_API_KEY,
                "anthropic-version": "2023-06-01"
            },
            body: JSON.stringify({
                model: "claude-sonnet-4-20250514",
                max_tokens: 1024,
                system: systemPrompt,
                messages
            })
        });

        const data = await response.json();
        const reply = data.content?.[0]?.text || "Sorry, I could not process that. Please try again.";

        res.json({ success: true, reply });
    } catch (err) {
        console.error("AI chat error:", err);
        res.json({ success: false, reply: "AI Tutor is temporarily unavailable. Please try again." });
    }
});

module.exports = router;
