require("dotenv").config();
const express = require("express");
const connectToDB = require("./database/db.js");
const authRoutes = require("./routes/auth-routes.js");
const homeRoutes = require("./routes/home-routes.js");
const adminRoutes = require("./routes/admin-routes.js");

connectToDB();

const app = express();
PORT = process.env.PORT || 3000;

// Middlewares
app.use(express.json());

// all routes here
app.use("/api/auth", authRoutes);
app.use("/api/home", homeRoutes);
app.use("/api/admin", adminRoutes);

app.listen(PORT, () => {
    console.log(`Serevr is now listenining to PORT : ${PORT}`);
});
