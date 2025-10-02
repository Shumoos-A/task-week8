
import { Sequelize } from "sequelize";

const sequelize = new Sequelize("witdb", "postgres", "200321", {
  host: "localhost",
  dialect: "postgres",
});

try {
  await sequelize.authenticate();
  console.log("✅ database connected");
} catch (err) {
  console.error("❌ unable to connect to database:", err);
}

export default sequelize;
