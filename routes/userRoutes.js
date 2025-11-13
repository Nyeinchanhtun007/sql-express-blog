// const router = express.Router();
const express = require("express");
const router = express.Router();

const userController = require("../controllers/userController");

router.get("/", userController.allUsers); // /users
router.get("/create", userController.showCreateForm); //!users/create (get)
router.post("/create", userController.create); //!users/create (post)
router.get("/edit/:id", userController.showEditForm); //!users/edit/:id (get)
router.post("/update/:id", userController.update); //!users/update/:id (post)
router.post("/delete/:id", userController.delete); //!users/delete/:id (post)

module.exports = router;
