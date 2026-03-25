const express = require("express");
const router = express.Router();
const postController = require("../controllers/postController");
						
const { verify, verifyAdmin, isLoggedIn } = require("../auth")


// add router here ------------------------------------

router.post("/create", verify, postController.createPost);

router.get("/", verify, postController.getAllPosts);

router.get("/:postId", verify, postController.getOnePost);

router.delete("/:postId", verify, verifyAdmin, postController.deletePost);




module.exports = router;