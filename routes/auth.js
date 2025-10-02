import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import user from "../models/user.js";

const router = express.Router();

// register
router.post("/register", async (req, res) => {
  try {
    // طباعة البيانات المرسلة من العميل
    const { username, email, password } = req.body;
    console.log("Request data:", req.body);  // هذا سيساعدك على التحقق من البيانات المستلمة
    
    // التحقق من وجود المستخدم في قاعدة البيانات
    const existingUser = await user.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: "email already exists" });
    }

    // التأكد من الاتصال بقاعدة البيانات وعدد المستخدمين
    const userCount = await user.count();  // هذا سيعطيك عدد المستخدمين في قاعدة البيانات
    console.log("User count:", userCount);  // طباعة عدد المستخدمين في قاعدة البيانات

    // تشفير كلمة المرور
    const hashedPassword = await bcrypt.hash(password, 10);

    // إنشاء مستخدم جديد
    const newUser = await user.create({
      username,
      email,
      password: hashedPassword,
    });

    // إرجاع الاستجابة بنجاح
    res.status(201).json({ message: "user registered", newUser });
  } catch (err) {
    // طباعة الأخطاء إذا حدثت
    console.error("register error:", err);  
    res.status(500).json({ message: "internal server error" });
  }
});

// login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const existingUser = await user.findOne({ where: { email } });
    if (!existingUser) {
      return res.status(400).json({ message: "invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, existingUser.password);
    if (!isMatch) {
      return res.status(400).json({ message: "invalid email or password" });
    }

    const token = jwt.sign(
      { id: existingUser.id, role: existingUser.role },
      "secret_key",
      { expiresIn: "1h" }
    );

    res.json({ message: "login successful", token });
  } catch (err) {
    console.error("login error:", err);
    res.status(500).json({ message: "internal server error" });
  }
});

export default router;
