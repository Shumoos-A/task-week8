import express from "express";
import user from "../models/user.js";
import { authenticate } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";

const router = express.Router();

// get all users (admin only)
router.get("/", authenticate, authorize(["admin"]), async (req, res) => {
  try {
    const users = await user.findAll();
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: "server error" });
  }
});

// get user by id
router.get("/:id", authenticate, async (req, res) => {
  try {
    if (req.user.role !== "admin" && req.user.id != req.params.id) {
      return res.status(403).json({ message: "forbidden" });
    }
    const oneUser = await user.findByPk(req.params.id);
    res.json(oneUser);
  } catch (err) {
    res.status(500).json({ message: "server error" });
  }
});

// update user
router.put("/:id", authenticate, async (req, res) => {
  try {
    if (req.user.role !== "admin" && req.user.id != req.params.id) {
      return res.status(403).json({ message: "forbidden" });
    }
    const oneUser = await user.findByPk(req.params.id);
    await oneUser.update(req.body);
    res.json(oneUser);
  } catch (err) {
    res.status(500).json({ message: "server error" });
  }
});

// delete user
router.delete("/:id", authenticate, authorize(["admin"]), async (req, res) => {
  try {
    const oneUser = await user.findByPk(req.params.id);
    if (!oneUser) return res.status(404).json({ message: "user not found" });
    await oneUser.destroy();
    res.json({ message: "user deleted" });
  } catch (err) {
    res.status(500).json({ message: "server error" });
  }
});

export default router;