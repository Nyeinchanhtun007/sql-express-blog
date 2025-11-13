const express = require("express");
const router = express.Router();
const User = require("../models/userModel");

router.get("/", async (req, res) => {
    const users = await User.findAll();
    res.json({data:users,message:"success"});
});

router.get("/:id", async (req, res) => {
    const user = await User.findById(req.params.id);
    res.json({data:user,message:"success"});
});

router.post("/", async (req, res) => {
    const { name, email, password } = req.body;
    const user = await User.create(name, email, password);
    res.json({data:user,message:"success"});
});

router.put("/:id", async (req, res) => {
    const { name, email, password } = req.body;
    const user = await User.update(req.params.id, name, email, password);
    res.json({data:user,message:"success"});
});

router.delete("/:id", async (req, res) => {
    const user = await User.delete(req.params.id);
    res.json({data:user,message:"success"});
});

module.exports = router;

