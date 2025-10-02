import sequelize from "./config/database.js";
import user from "./models/user.js";
import post from "./models/post.js";

const testConnection = async () => {
  try {
    // تجربة الاتصال بالـ db
    await sequelize.authenticate();
    console.log("✅ db connected successfully");

    // مزامنة بدون مسح بيانات
    await sequelize.sync();
    console.log("✅ tables synced (without drop)");

    // جلب أول مستخدم
    const existingUser = await user.findOne();
    if (existingUser) {
      console.log("👤 found user:", existingUser.toJSON());
    } else {
      console.log("⚠️ no users found, try registering one via /auth/register");
    }

    // جلب أول بوست
    const existingPost = await post.findOne();
    if (existingPost) {
      console.log("📝 found post:", existingPost.toJSON());
    } else {
      console.log("⚠️ no posts found, try creating one via /posts");
    }

    process.exit();
  } catch (err) {
    console.error("❌ error during test:", err);
    process.exit(1);
  }
};

testConnection();
