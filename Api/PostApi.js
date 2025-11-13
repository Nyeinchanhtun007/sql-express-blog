const express = require("express");
const router = express.Router();
const Post = require("../models/postModel");  

router.get("/", async (req, res) => {
    const posts = await Post.findAll();
    res.json({data:posts,message:"success"});
});

router.get("/:id", async (req, res) => {
    const post = await Post.findById(req.params.id);
    res.json({data:post,message:"success"});
});

router.post("/", async (req, res) => {
    const { title, content, user_id } = req.body;
    const post = await Post.create(title, content, user_id);
    res.json({data:post,message:"success"});
});

router.put("/:id", async (req, res) => {
    const { title, content, user_id } = req.body;
    const post = await Post.update(req.params.id, title, content, user_id);
    res.json({data:post,message:"success"});
});

router.delete("/:id", async (req, res) => {
    const post = await Post.delete(req.params.id);
    res.json({data:post,message:"success"});
});

module.exports = router;
