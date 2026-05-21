const express = require("express");
const cors = require("cors");
const session = require("express-session");

const authRoutes = require("./routes/authRoutes");
const carRoutes = require("./routes/carRoutes");
const packageRoutes = require("./routes/packageRoutes");
const servicePackageRoutes = require("./routes/servicePackageRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const reportRoutes = require("./routes/reportRoutes");

const app = express();

app.use(express.json());

app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true,
  })
);

app.use(
  session({
    secret: "cwsm_secret_key",
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: false,
      httpOnly: true,
      sameSite: "lax",
      maxAge: 1000 * 60 * 60,
    },
  })
);

app.use("/api/auth", authRoutes);
app.use("/api/cars", carRoutes);
app.use("/api/packages", packageRoutes);
app.use("/api/services", servicePackageRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/reports", reportRoutes);

app.get("/", (req, res) => {
  res.send("CWSMS Backend is running");
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});