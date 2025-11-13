const db = require("../config/database");
const bcrypt = require("bcrypt");

class User{
  static async create(name,email,password){
    try{
    // let oldUser = await User.findByEmail(email)
    // if(oldUser){
    //   throw new Error("User already exists")
    // }
    const hashedPassword = await bcrypt.hash(password,10)
    const [result] = await db.query("INSERT INTO users (name,email,password) VALUES (?,?,?)",[name,email,hashedPassword])
    return result.insertId;
    }catch(error){
      console.error("Error creating user",error)
      throw error;
    }
  }
  static async findByEmail(email){
    try{
      const [user] = await db.query("SELECT * FROM users WHERE email = ?",[email])
      return user[0];
    }catch(error){
      console.error("Error finding user by email:",error)
      throw error;
    }
  }
  static async findById(id){
    try{
      const [user] = await db.query("SELECT * FROM users WHERE id = ?",[id])
      return user[0];
    }catch(error){
      console.error("Error finding user by id:",error)
      throw error;
    }
  }
  static async update(id,name,email){
    try{
      const [result] = await db.query("UPDATE users SET name = ?, email = ? WHERE id = ?",[name,email,id])
      return result;
    }catch(error){
      console.error("Error updating user:",error)
      throw error;
    }
  }
  static async delete(id){
    try{
      await db.query("DELETE FROM users WHERE id = ?",[id])
    }catch(error){
      console.error("Error deleting user:",error)
      throw error;
    }
  }
  static async findAll(){
    try{
      const [users] = await db.query("SELECT * FROM users");
      return users;
    }catch(error){
     console.error("Error fetcthin users",error);
     throw error;
    }
  }
}

module.exports = User;
