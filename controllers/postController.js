const bcrypt = require('bcrypt');
const Post = require("../models/Post");

const auth = require("../auth");
const { errorHandler } = require("../auth");

module.exports.createPost = (req, res) => {

	const { title, content, author } = req.body;
	const userId = req.user.id;

if (!title || !content || !author) {
	return res.status(400).send({
		success: false,
		error: "All fields are required"
	});
}

Post.create({
	title,
	content,
	author
})

.then(post => {
	return res.status(201).send({
		success: true,
		message: "Posted successfully",
		post: post
	});


})

.catch(error => errorHandler(error, req, res));

}


module.exports.getAllPosts = (req, res) => {

	const userId = req.user.id;

    return Post.find({})
    .then(posts => {
        if (posts.length === 0) {
            throw { 
                status: 404, 
                sucess: false, 
                message: "No posts yet"
            };
        }
        
        return res.status(200).send({
            success: true,
            posts: posts
        });
    })
    .catch(error => errorHandler(error, req, res));
}



module.exports.getOnePost = (req, res) => {
    
    const { postId } = req.params;
    const userId = req.user.id;

    if (!postId) {
        return res.status(400).send({
            success: false,
            error: "Post ID is required"
        });
    }

    return Post.findById(postId)
    .then(post => {
        if (!post) {
            throw { 
                success: false,
                status: 404, 
                message: "Post not found"};
        }
        
        return res.status(200).send({
            success: true,
            post: post
        });
    })
    .catch(error => errorHandler(error, req, res));
}


module.exports.deletePost = (req, res) => {

	const userId = req.user.id;
	const { postId } = req.params;

	if (!postId) {
		return res.status(400).send({
			success: false,
			error: "Post ID is required"
		});
	}

	return Post.findByIdAndDelete(postId)
	.then(post => {

		if (!post) {

			throw {
				status: 404,
				success: false,
				message: "Post already deleted"
			};
		}

		return res.status(200).send({
			success: true,
			message: "Post deleted successfully"
		});
	})

	.catch(error => errorHandler(error, req, res));
}
	

















