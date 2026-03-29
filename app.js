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

const mongoose = require('mongoose');

// Add the DNS fix we discussed earlier if you are on a restricted network
const dns = require('node:dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ Connected to MongoDB Atlas successfully!"))
  .catch(err => console.error("❌ Connection error:", err));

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

// ─── Level Test (Quiz) ────────────────────────────────────────────────────────
const quizQuestions = [
    // DSA
    { id:1, topic:"DSA", q:"Time complexity of binary search?", o:["O(n)","O(log n)","O(n log n)","O(1)"], a:"O(log n)" },
    { id:2, topic:"DSA", q:"FIFO DS?", o:["Stack","Queue","Tree","Graph"], a:"Queue" },
    { id:3, topic:"DSA", q:"LIFO DS?", o:["Queue","Stack","Heap","Graph"], a:"Stack" },
    { id:4, topic:"DSA", q:"Quicksort avg?", o:["O(n^2)","O(n log n)","O(n)","O(log n)"], a:"O(n log n)" },
    { id:5, topic:"DSA", q:"Root node has?", o:["Parent","Child","No parent","Leaf"], a:"No parent" },
    { id:6, topic:"DSA", q:"DFS uses?", o:["Queue","Stack","Array","Tree"], a:"Stack" },
    { id:7, topic:"DSA", q:"BFS uses?", o:["Stack","Queue","Tree","Graph"], a:"Queue" },
    { id:8, topic:"DSA", q:"Heap is?", o:["Tree","Graph","Stack","Queue"], a:"Tree" },
    { id:9, topic:"DSA", q:"Linked list stores?", o:["Array","Pointers","Stack","Graph"], a:"Pointers" },
    { id:10, topic:"DSA", q:"Graph has?", o:["Nodes","Edges","Both","None"], a:"Both" },
  
    // WEB DEV
    { id:11, topic:"Web", q:"HTML stands for?", o:["Hyper Text Markup Language","HighText Machine Language","Hyperlinks","None"], a:"Hyper Text Markup Language" },
    { id:12, topic:"Web", q:"JS tag?", o:["<js>","<script>","<code>","<javascript>"], a:"<script>" },
    { id:13, topic:"Web", q:"CSS used for?", o:["Logic","Styling","DB","Server"], a:"Styling" },
    { id:14, topic:"Web", q:"React is?", o:["Library","Language","DB","Server"], a:"Library" },
    { id:15, topic:"Web", q:"Node.js runs on?", o:["Browser","Server","DB","OS"], a:"Server" },
    { id:16, topic:"Web", q:"Which is backend?", o:["HTML","CSS","Node","Bootstrap"], a:"Node" },
    { id:17, topic:"Web", q:"Local storage is?", o:["Server","Browser","DB","API"], a:"Browser" },
    { id:18, topic:"Web", q:"Flexbox is in?", o:["JS","HTML","CSS","Node"], a:"CSS" },
    { id:19, topic:"Web", q:"HTTP means?", o:["Hyper Transfer Text Protocol","HyperText Transfer Protocol","High Transfer","None"], a:"HyperText Transfer Protocol" },
    { id:20, topic:"Web", q:"API stands for?", o:["App Program Interface","Application Programming Interface","Advanced Program","None"], a:"Application Programming Interface" }
];

app.get("/level-test", isLoggedIn, (req, res) => {
    res.render("leveltest", { user: req.user, questions: quizQuestions, result: null });
});

app.post("/level-test", isLoggedIn, (req, res) => {
    let dsa = 0, web = 0;
  
    quizQuestions.forEach(q => {
      const ans = req.body['q_' + q.id];
      if(ans === q.a) {
        if(q.topic === 'DSA') dsa++;
        else web++;
      }
    });
  
    const dsaScore = (dsa / 10) * 100;
    const webScore = (web / 10) * 100;
  
    const getLevel = s => s < 50 ? "Beginner" : s < 75 ? "Intermediate" : "Advanced";
  
    const result = {
      dsaScore, webScore,
      dsaLevel: getLevel(dsaScore),
      webLevel: getLevel(webScore)
    };
  
    res.render("leveltest", { user: req.user, questions: quizQuestions, result });
});

// ─── Start Server ─────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 VSK Institutions running on http://localhost:${PORT}`);
});
