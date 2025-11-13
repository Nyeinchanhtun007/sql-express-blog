const db = require("../config/database");

class Post {
  //create new post
  static async create(userId, title, content, photo) {
    try {
      const [result] = await db.query(
        "INSERT INTO posts (user_id,title,content,photo) VALUES (?,?,?,?)",
        [userId, title, content, photo]
      );
      return result.insertId;
    } catch (error) {
      console.error("Error creating post", error);
      throw error;
    }
  }
  //find all posts
  // static async findAll() {
  //   try {
  //     const [rows] = await db.query(
  //       "SELECT posts.*, users.name as author FROM posts JOIN users ON posts.user_id = users.id"
  //     );
  //     return rows;
  //   } catch (error) {
  //     console.error("Error fetching posts", error);
  //     throw error;
  //   }
  // }

  //find all posts with pagination
  static async findAll(limit=5,offset=0){
    try{
      const [rows] = await db.query("SELECT posts.*, users.name AS author FROM posts JOIN users ON posts.user_id = users.id ORDER BY posts.id DESC LIMIT ? OFFSET ?",[limit,offset])
      return rows;
    }catch(error){
      console.error("Error fetching posts",error)
      throw error;
    }
  }

  static async countAll(){
    try{
      const [rows] = await db.query("SELECT COUNT(*) as count FROM posts")
      // console.log("countAll",rows)
      // console.log("countAll row[0]",rows[0])
      // console.log("countAll row[0].count",rows[0].count)
      return rows[0].count;
    }catch(error){
      console.error("Error counting posts",error)
      throw error;
    }
  }

  //find post by id
  static async findById(id) {
    try {
      const [rows] = await db.query(
        "SELECT posts.*, users.name as author FROM posts JOIN users ON posts.user_id = users.id WHERE posts.id = ?",
        [id]
      );
      console.log("user for post edit", rows);
      console.log("user for post edit row[0]", rows[0]);
      return rows[0];
    } catch (error) {
      console.error("Error finding post by ID", error);
      throw error;
    }
  }

  //update post
  static async update(id, title, content, photo, user_id) {
    try {
      if (photo) {
        await db.query(
          "UPDATE posts SET title = ?, content = ?, photo = ?, user_id = ? WHERE id = ?",
          [title, content, photo, user_id, id]
        );
      } else {
        await db.query(
          "UPDATE posts SET title = ?, content = ?, user_id = ? WHERE id = ?",
          [title, content, user_id, id]
        );
      }
    } catch (error) {
      console.error("Error updating post", error);
      throw error;
    }
  }

  static async search(query, limit = 5, offset = 0) {
    try {
      const [rows] = await db.query(
        `SELECT p.*, u.name AS author 
         FROM posts p LEFT JOIN users u ON p.user_id = u.id 
         WHERE p.title LIKE ? OR p.content LIKE ?
         ORDER BY p.id DESC 
         LIMIT ? OFFSET ?`,
        [
          `%${query}%`, // for p.title
          `%${query}%`, // for p.content
          limit,        // limit
          offset        // offset
        ]
      );
      return rows;
    } catch (error) {
      console.error("Error searching posts", error);
      throw error;
    }
  }

  static async delete(id){
    try{
      await db.query("DELETE FROM posts WHERE id = ?",[id])
    }catch(error){
      console.error("Error deleting post:",error)
      throw error;
    }
  }

  static async countSearch(query) {
    try {
      const [rows] = await db.query(
        "SELECT COUNT(*) as count FROM posts WHERE title LIKE ? OR content LIKE ?",
        ["%" + query + "%", "%" + query + "%"]
      );
      return rows[0].count;
    } catch (error) {
      console.error("Error counting search posts:", error);
      throw error;
    }
  }
}

module.exports = Post;
