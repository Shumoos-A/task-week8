import express from "express";
import post from "../models/post.js";
import { authenticate } from "../middleware/authMiddleware.js";

const router = express.Router();

// get all posts
router.get("/", async (req, res) => {
  try {
    const posts = await post.findAll();
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: "server error" });
  }
});

// get one post
router.get("/:id", async (req, res) => {
  try {
    const onePost = await post.findByPk(req.params.id);
    if (!onePost) return res.status(404).json({ message: "post not found" });
    res.json(onePost);
  } catch (err) {
    res.status(500).json({ message: "server error" });
  }
});

// create post
router.post("/", authenticate, async (req, res) => {
  try {
    const { title, content } = req.body;
    const newPost = await post.create({ title, content, userId: req.user.id });
    res.json(newPost);
  } catch (err) {
    res.status(500).json({ message: "server error" });
  }
});

// update post
router.put("/:id", authenticate, async (req, res) => {
  try {
    const onePost = await post.findByPk(req.params.id);
    if (!onePost) return res.status(404).json({ message: "post not found" });

    if (onePost.userId !== req.user.id) {
      return res.status(403).json({ message: "forbidden" });
    }

    await onePost.update(req.body);
    res.json(onePost);
  } catch (err) {
    res.status(500).json({ message: "server error" });
  }
});

// delete post
router.delete("/:id", authenticate, async (req, res) => {
  try {
    const onePost = await post.findByPk(req.params.id);
    if (!onePost) return res.status(404).json({ message: "post not found" });

    if (onePost.userId !== req.user.id) {
      return res.status(403).json({ message: "forbidden" });
    }

    await onePost.destroy();
    res.json({ message: "post deleted" });
  } catch (err) {
    res.status(500).json({ message: "server error" });
  }
});

export default router;
