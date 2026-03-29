
✨✨✨✨The explation video of  the project   website  video link ( https://drive.google.com/file/d/13VaZ-MfwJXPUUxrVWVO804yPyfULwKeX/view?usp=sharing )


# VSK Institutions | AI-Powered EdTech Platform 🚀

Welcome to **VSK Institutions**, a modern, full-stack learning platform designed for the futuristic learner. Seamlessly combining core academic tracking with advanced AI-powered tutoring and skill assessments.

---

## ✨ Key Features

### 1. 📊 Smart Dashboard
-   **Real-time Stats:** Track your enrollment counts, total hours learned, quiz average, and certificates at a glance.
-   **Weekly Activity:** Visualize your learning consistency with an interactive bar chart.
-   **Continue Learning:** Jump back into your last session with one click.
-   **Personalized Progress:** Each card shows unique progress tailored to the logged-in student.

### 2. 🤖 AI Tutor
-   **Anytime Assistance:** Ask the AI tutor anything directly from your dashboard or a dedicated tutor page.
-   **Context-Aware Chat:** Get help with specific topics like Machine Learning, Data Structures, or Web Dev instantly.
-   **Seamless Interaction:** Rich, chat-bubble interface for a natural conversational experience.

### 3. 📝 Skill Assessment (Level Test)
-   **Knowledge Benchmark:** A comprehensive 20-question test covering **Data Structures & Algorithms (DSA)** and **Web Development**.
-   **Detailed Reporting:** Instant scoring and level classification (Beginner, Intermediate, Advanced) after submission.
-   **Visual Progress:** Color-coded reports and progress bars for domain-specific insights.

### 4. 📚 Course Catalog & Management
-   **500+ Courses:** Browse categories from CS Fundamentals to modern Web Technologies.
-   **One-Click Enrollment:** Enroll instantly and keep a persistent record linked to your account.
-   **Guides & Resources:** Direct access to curated study materials, including PDF guides for DSA and MERN stack.

### 5. 🏆 Certifications
-   **Verified Achievements:** View your collection of earned certificates for completed courses.
-   **LinkedIn Integration:** Easily share your verified certificates with your professional network.

### 6. 🔒 Secure Account Management
-   **JWT Authentication:** Robust session management with HTTP-only cookies and secure JSON Web Tokens.
-   **Advanced Profiles:** Dynamic profile pages reflecting individual user data across the entire platform.
-   **Dynamic Settings:** Full control over your name, email, and a secure password-update system.

---

## 🛠️ Technology Stack

| Core | Security & Auth | Database | Design |
| :--- | :--- | :--- | :--- |
| **Node.js** | **jsonwebtoken (JWT)** | **MongoDB** | **Vanilla CSS (Premium)** |
| **Express.js** | **bcrypt (Hashing)** | **Mongoose** | **EJS (Template Engine)** |
| **CommonJS** | **cookie-parser** | **dotenv** | **Inter (Typography)** |

---

## 🚀 Getting Started

### Prerequisites
-   [Node.js](https://nodejs.org/) (v16+)
-   [MongoDB](https://www.mongodb.com/) (Atlas or local instance)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/v-s-k-2004/hackathonproject.git
    cd hackathonproject
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Setup Environment Variables:**
    Create a `.env` file in the root directory and add the following:
    ```env
    PORT=3000
    MONGO_URI=your_mongodb_connection_string
    JWT_SECRET=your_jwt_secret_key
    ```

4.  **Launch the Platform:**
    -   **For Production:**
        ```bash
        npm start
        ```
    -   **For Development (with Nodemon):**
        ```bash
        npm run dev
        ```

---

## 📁 Project Structure

```text
├── config/             # Database connection logic
├── models/             # Mongoose schemas (Student, Lecture, etc.)
├── public/             # Static assets (CSS, JS, Images)
├── routes/             # API and Page route handlers
├── util/               # Middlewares (Auth, etc.)
├── views/              # EJS templates (Pages)
├── app.js              # Application entry point
└── .env                # Environment configuration
```

---

## 🎯 Our Mission
Our goal at **VSK Institutions** is to democratize high-quality education through AI-assisted personalization, enabling students to learn at their own pace with world-class resources and tools.

---

### 📬 Contact
-   **GitHub:** [@v-s-k-2004](https://github.com/v-s-k-2004)
-   **Platform Name:** VSK Institutions

**Happy Learning!** 🎓✨
