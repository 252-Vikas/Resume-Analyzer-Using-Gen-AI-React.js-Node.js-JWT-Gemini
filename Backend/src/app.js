
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const app = express();

// IMPORTANT: Put your actual FRONTEND URL here.
// Do not use the backend URL unless both are genuinely the same origin.
const allowedOrigins = [
    "http://localhost:5173",
    "https://resume-analyzer-using-gen-ai-react-zeta.vercel.app"
];

app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        return callback(new Error("CORS blocked origin: " + origin));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// IMPORTANT: Register your actual API routes here.
// Uncomment and adjust paths according to your project structure.

// const authRouter = require("./routes/auth.routes");
// app.use("/api/auth", authRouter);

// const interviewRouter = require("./routes/interview.routes");
// app.use("/api/interview", interviewRouter);

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Resume Analyzer API is running"
    });
});

module.exports = app;
