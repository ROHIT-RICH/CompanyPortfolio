// ======================= server.js =======================
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");

const contactRoutes = require("./routes/contactRoutes");

// Load env
dotenv.config();

// Connect DB
connectDB();

const app = express();

// ======================= CORS CONFIG =======================

// Add your frontend URLs here
const allowedOrigins = [
  "http://localhost:3000",
  "http://localhost:5173",
  "https://webixinfotech.in",
];

// CORS middleware
app.use(
  cors({
    origin: function (origin, callback) {
      // Allow Postman / mobile apps (no origin)
      if (!origin) return callback(null, true);

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      } else {
        return callback(new Error("CORS blocked: Not allowed"));
      }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Extra headers safety
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Credentials", "true");
  next();
});

// ======================= MIDDLEWARE =======================
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ======================= ROUTES =======================
app.use("/api/dashboard", require("./routes/dashboardRoutes"));
app.use("/api/projects", require("./routes/projectRoutes"));
app.use("/api/services", require("./routes/serviceRoutes"));
app.use("/api/contact", require("./routes/contactRoutes"));
app.use("/api/contacts", contactRoutes);
app.use("/api/auth", require("./routes/authRoutes"));

// ======================= STATIC =======================
app.use("/uploads", express.static("uploads"));

// ======================= HEALTH CHECK =======================
app.get("/", (req, res) => {
  res.send("API Running 🚀");
});

// ======================= ERROR HANDLER =======================
app.use((err, req, res, next) => {
  console.error(err.message);

  if (err.message.includes("CORS")) {
    return res.status(403).json({ message: err.message });
  }

  res.status(500).json({
    message: "Server Error",
  });
});

// ======================= SERVER =======================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () =>
  console.log(`✅ Server running on port ${PORT}`)
);