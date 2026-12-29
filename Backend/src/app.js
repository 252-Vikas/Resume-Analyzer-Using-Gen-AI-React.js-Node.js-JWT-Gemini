
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const app = express();

const allowedOrigins = [
    "http://localhost:5173",
    "https://resume-analyzer-using-gen-ai-react-kohl.vercel.app",
    "https://resume-analyzer-using-gen-ai-react-js-node-js-jwt-5rlqad0qo.vercel.app",
    "https://resume-analyzer-using-gen-ai-react-js-node-js-jwt-1efq8gefx.vercel.app/login"
];

app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        return callback(new Error("CORS origin not allowed: " + origin));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());
app.use(cookieParser());

// Register routes after CORS
// app.use("/api/auth", authRouter);
// app.use("/api/interview", interviewRouter);

module.exports = app;
