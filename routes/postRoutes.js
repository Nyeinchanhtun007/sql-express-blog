const express = require("express");
const router = express.Router();

const postController = require("../controllers/postController");

router.get("/", postController.index); // /posts
router.get("/create", postController.showCreateForm); //!posts/create (get)
router.post("/create", postController.create); //!posts/create (post)
router.get("/edit/:id", postController.showEditForm); //!posts/edit/:id (get)
router.post("/update/:id", postController.update); //!posts/update/:id (post)
router.post("/delete/:id", postController.delete); //!posts/delete/:id (post)
router.get("/search", postController.search); //!posts/search (get)
router.get("/:id", postController.details); //!posts/:id (get)
router.post("/upload-image", postController.uploadImage); //for QuillJS image upload
module.exports = router;




