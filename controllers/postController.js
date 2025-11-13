const Post = require("../models/postModel");
const User = require("../models/userModel");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const storage = multer.diskStorage({
  destination: "./public/uploads",
  filename: (_req, file, cb) => {
    cb(
      null,
      file.fieldname + "_" + Date.now() + path.extname(file.originalname)
    );
  },
});

const upload = multer({ storage: storage }).single("photo"); //photo is the name of the file (table column name)

exports.index = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = 5;
    const offset = (page - 1) * limit;
    console.log("page",page)
    console.log("limit",limit)
    console.log("offset",offset)
    const posts = await Post.findAll(limit, offset);
    // console.log("posts",posts);

    const totalPosts = await Post.countAll();
    const totalPages = Math.ceil(totalPosts / limit);
    console.log("totalPosts",totalPosts)
    console.log("totalPages",totalPages)

    // res.status(200).json(posts);
    res.render("posts/list", {
      posts,
      title: "Post Lists",
      currentPage: page,
      totalPages,
      baseUrl: `/posts`,
      q: "" // Pass empty search query to the view
    });
  } catch (error) {
    console.log("Error fetching posts", error);
    res.status(500).send("Server Error");
  }
};

exports.showCreateForm = async (_req, res) => {
  try {
    const users = await User.findAll();
    console.log("user for post create", users);
    res.render("posts/create", { users, title: "Create New Post" });
  } catch (error) {
    console.log("Error fetching users", error);
    res.status(500).send("Server Error");
  }
};

exports.create = async (req, res) => {
  upload(req, res, async (error) => {
    if (error) {
      console.log("Error uploading file", error);
      res.status(500).send("Error uploading file");
    }
    const { user_id, title, content } = req.body;
    const photo = req.file ? req.file.filename : null;
    try {
      await Post.create(user_id, title, content, photo);
      res.redirect("/posts");
    } catch (error) {
      console.log("Error creating post", error);
      res.status(500).send("Server Error");
    }
  });
};

exports.showEditForm = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    const users = await User.findAll();
    // console.log("user for post edit",post)
    res.render("posts/edit", { post, users, title: "Edit Post" });
  } catch (error) {
    console.log("Error fetching users", error);
    res.status(500).send("Server Error");
  }
};

//update post
exports.update = async (req, res) => {
  upload(req, res, async (error) => {
    if (error) {
      console.log("Error uploading file", error);
      res.status(500).send("Error uploading file");
    }
    const { user_id, title, content } = req.body;
    const photo = req.file ? req.file.filename : null;
    try {
      await Post.update(req.params.id, title, content, photo, user_id);
      res.redirect("/posts");
    } catch (error) {
      console.log("Error updating post", error);
      res.status(500).send("Server Error");
    }
  });
};

exports.search = async (req, res) => {
  try {
    const q = req.query.q || "";
    const page = parseInt(req.query.page) || 1;
    const limit = 5;
    const offset = (page - 1) * limit;
    
    console.log("search query", q);
    console.log("page", page);
    console.log("limit", limit);
    console.log("offset", offset);
    
    const posts = await Post.search(q, limit, offset);
    const totalPosts = await Post.countSearch(q);
    const totalPages = Math.ceil(totalPosts / limit);
    
    console.log("totalPosts", totalPosts);
    console.log("totalPages", totalPages);
    
    res.render("posts/list", {
      posts,
      title: `Search Results for ${q}`,
      currentPage: page,
      totalPages,
      baseUrl: `/posts/search?q=${encodeURIComponent(q)}`,
      q: q // Pass the search query to the view
    });
  } catch (error) {
    console.log("Error Searching posts", error);
    res.status(500).send("Server Error");
  }
};

exports.details = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).send("Post not found");
    res.render("posts/details", { post, title: "Post Details" });
  } catch (error) {
    console.log("Error fetching users", error);
    res.status(500).send("Server Error");
  }
};

exports.delete = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    console.log("photo", post.photo);
    if (post.photo) {
      const photoPath = path.join(__dirname, "../public/uploads", post.photo);
      // console.log("photoPath",photoPath)
      fs.unlink(photoPath, (err) => {
        if (err) {
          console.error("❌ Error deleting photo file:", err);
        } else {
          console.log("✅ Photo deleted:", photoPath);
        }
      });
    }
    await Post.delete(req.params.id);

    res.redirect("/posts");
  } catch (error) {
    console.log("Error deleting post", error);
    res.status(500).send("Server Error");
  }
};

exports.uploadImage = (req, res) => {
  const imageUpload = multer({
    storage: storage
  }).single('image');
  imageUpload(req, res, function (err) {
    if (err) {
      return res.status(500).json({ error: 'Image upload failed' });
    }
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }
    const imageUrl = `/uploads/${req.file.filename}`;
    res.status(200).json({ url: imageUrl });
  });
};
// const Post = require("../models/postModel");
// const User = require("../models/userModel");
// const multer = require("multer");
// const path = require("path"); // Add this to handle file extensions

// const storage = multer.diskStorage({
//   destination: "./public/uploads/",
//   filename: (_req, file, cb) => {
//     cb(
//       null,
//       file.fieldname + "_" + Date.now() + path.extname(file.originalname)
//     );
//   },
// });
// // cat.png
// // cat_5345645646.png 

// const upload = multer({
//   storage: storage,
// }).single("photo"); // photo is file name(table column name)

// exports.index = async (req, res) => {
//   try {
//     const page = parseInt(req.query.page) || 1;
//     const limit = 5;
//     const offset = (page - 1) * limit; // 5-> 0, 10-> 5, 15-> 10,20-> 15
//     console.log("page", page);
//     console.log("offset", offset);
//     const posts = await Post.findAll(limit, offset);
//     const totalPosts = await Post.countAll();
//     const totalPages = Math.ceil(totalPosts / limit);
//     // console.log("posts", posts);
//     console.log("totalPages", totalPages);
//     console.log("totalPages", totalPages);
//     res.render("posts/list", {
//       posts,
//       title: "Post List",
//       currentPage: page,
//       totalPages,
//       baseUrl: "/posts"
//     });
//   } catch (error) {
//     console.error("Error fetching posts:", error);
//     res.status(500).send("Server Error");
//   }
// };

// exports.showCreateForm = async (_req, res) => {
//   try {
//     const users = await User.findAll();
//     console.log("users for create post", users)
//     res.render("posts/create", { users, title: "Create New Post" });
//   } catch (error) {
//     console.error("Error fetching users:", error);
//     res.status(500).send("Server Error");
//   }
// };

// exports.create = async (req, res) => {
//   upload(req, res, async (err) => {
//     if (err) {
//       console.error("Error uploading photo:", err);
//       return res.status(500).send("Error uploading photo");
//     }
//     const { user_id, title, content } = req.body;
//     const photo = req.file ? req.file.filename : null;

//     // Debug logs
//     // console.log("Form data received:");
//     // console.log("user_id:", user_id);
//     // console.log("title:", title);
//     // console.log("content:", content);
//     // console.log("content length:", content ? content.length : 0);
//     // console.log("photo:", photo);

//     try {
//       await Post.create(user_id, title, content, photo);
//       res.redirect("/posts");
//     } catch (error) {
//       console.error("Error creating post:", error);
//       res.status(500).send("Server Error");
//     }
//   });
// };

// exports.showEditForm = async (req, res) => {
//   try {
//     const post = await Post.findById(req.params.id);
//     const users = await User.findAll();
//     res.render("posts/edit", { post, users, title: "Edit Post" });
//   } catch (error) {
//     console.error("Error fetching post:", error);
//     res.status(500).send("Server Error");
//   }
// };

// exports.update = async (req, res) => {
//   upload(req, res, async (err) => {
//     if (err) {
//       console.error("Error uploading photo:", err);
//       return res.status(500).send("Error uploading photo");
//     }
//     const { title, content, user_id } = req.body;
//     const photo = req.file ? req.file.filename : null;
//     try {
//       await Post.update(req.params.id, title, content, photo, user_id);
//       res.redirect("/posts");
//     } catch (error) {
//       console.error("Error updating post:", error);
//       res.status(500).send("Server Error");
//     }
//   });
// };

// exports.delete = async (req, res) => {
//   try {
//     await Post.delete(req.params.id);
//     res.redirect("/posts");
//   } catch (error) {
//     console.error("Error deleting post:", error);
//     res.status(500).send("Server Error");
//   }
// };

// // Post Search
// exports.search = async (req, res) => {
//   try {
//     const q = req.query.q || '';
//     const page = parseInt(req.query.page) || 1;
//     const limit = 5;
//     const offset = (page - 1) * limit;
//     const posts = await Post.search(q);
//     // const posts = await Post.search(q, limit, offset);
//     const totalPosts = await Post.countSearch(q);
//     const totalPages = Math.ceil(totalPosts / limit);
//     res.render("posts/list", {
//       posts,
//       title: `Search Results for '${q}'`,
//       currentPage: page,
//       totalPages,
//       baseUrl: `/posts?q=${encodeURIComponent(q)}`
//     });
//   } catch (error) {
//     console.error("Error searching posts:", error);
//     res.status(500).send("Server Error");
//   }
// };

// exports.details = async (req, res) => {
//   try {
//     const post = await Post.findById(req.params.id);
//     if (!post) return res.status(404).send('Post not found');
//     res.render('posts/details', { post, title: post.title });
//   } catch (error) {
//     console.error('Error fetching post details:', error);
//     res.status(500).send('Server Error');
//   }
// };

// exports.uploadImage = (req, res) => {
//   const imageUpload = multer({
//     storage: storage
//   }).single('image');
//   imageUpload(req, res, function (err) {
//     if (err) {
//       return res.status(500).json({ error: 'Image upload failed' });
//     }
//     if (!req.file) {
//       return res.status(400).json({ error: 'No file uploaded' });
//     }
//     const imageUrl = `/uploads/${req.file.filename}`;
//     res.status(200).json({ url: imageUrl });
//   });
// };