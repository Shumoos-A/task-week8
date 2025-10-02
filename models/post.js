import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";
import user from "./user.js";

const post = sequelize.define("post", {
  title: { type: DataTypes.STRING, allowNull: false },
  content: { type: DataTypes.TEXT, allowNull: false },
});

user.hasMany(post, { foreignKey: "userId" });
post.belongsTo(user, { foreignKey: "userId" });

export default post;
