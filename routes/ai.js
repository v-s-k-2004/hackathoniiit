const express = require("express");
const router = express.Router();
const { isLoggedIn } = require("../util/auth-middleware");

router.post("/chat", isLoggedIn, async (req, res) => {
    try {
        const { message, history } = req.body;
        const user = req.user;

        const GROQ_KEY = process.env.GROQ_API_KEY;

        console.log("Groq Key loaded:", !!GROQ_KEY);
        console.log("User message:", message);

        if (!GROQ_KEY) {
            return res.json({ success: false, reply: "❌ GROQ_API_KEY missing in .env file!" });
        }

        const systemText = `You are NeuralPath, the AI Tutor for VSK Institutions — an EdTech platform.
You are helping ${user.firstName} ${user.lastName}, a student at VSK Institutions.
You are warm, encouraging, and educational. Explain concepts clearly with examples.
Focus on: Computer Science, Machine Learning, Web Development, Data Structures, and academics.
Keep responses helpful and concise.`;

        // Build messages array from history
        const messages = [{ role: "system", content: systemText }];
        if (history && Array.isArray(history)) {
            history.forEach(h => messages.push({ role: h.role === "assistant" ? "assistant" : "user", content: h.content }));
        }
        messages.push({ role: "user", content: message });

        const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${GROQ_KEY}`
            },
            body: JSON.stringify({
                model: "llama-3.3-70b-versatile",
                messages,
                max_tokens: 1024,
                temperature: 0.7
            })
        });

        const data = await response.json();
        console.log("Groq response status:", response.status);

        if (!response.ok) {
            console.error("Groq API error:", JSON.stringify(data));
            return res.json({ success: false, reply: "AI error: " + (data.error?.message || "Unknown error") });
        }

        const reply = data.choices?.[0]?.message?.content || "Sorry, no response generated.";
        res.json({ success: true, reply });

    } catch (err) {
        console.error("AI chat error:", err.message);
        res.json({ success: false, reply: "Server error: " + err.message });
    }
});

module.exports = router;
