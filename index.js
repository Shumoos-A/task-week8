import express from "express";
import bodyParser from "body-parser";
import sequelize from "./config/database.js";
import authRoutes from "./routes/auth.js";
import userRoutes from "./routes/users.js";
import postRoutes from "./routes/posts.js";

const app = express();
app.use(bodyParser.json());

app.use("/auth", authRoutes);
app.use("/users", userRoutes);
app.use("/posts", postRoutes);

sequelize.sync().then(() => {
  console.log("✅ database synced");
  app.listen(3000, () => console.log("🚀 server running on port 3000"));
}).catch(err => {
  console.error("❌ db sync error:", err);
});
