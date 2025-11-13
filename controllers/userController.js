const User = require("../models/userModel")

exports.allUsers = async (_, res) => {
  //   const users = [
  //     {
  //       id: 1,
  //       name: "John Doe",
  //       email: "johndoe@example.com",
  //     },
  //     {
  //       id: 2,
  //       name: "Jane Doe",
  //       email: "janedoe@example.com",
  //     },
  //     {
  //       id: 3,
  //       name: "Mg Mg",
  //       email: "mgmg@example.com",
  //     },
  //     {
  //       id: 4,
  //       name: "Su Su",
  //       email: "susu@example.com",
  //     },
  //     {
  //       id: 5,
  //       name: "Mya Mya",
  //       email: "myamy@example.com",
  //     },
  //   ];
  const users = await User.findAll();

  console.log(users);
  res.render("users/index", { users, title: "User Lists" });
};


//go to create user page(users-> create.ejs)
exports.showCreateForm = (_, res) => {
  res.render("users/create", { title: "Create User" ,error:null});
};

//create user(User Model-> create method)
exports.create = async (req,res)=>{
  console.log(req.body);
  const {name,email,password}=req.body;
  console.log(email);
  let user = await User.findByEmail(email);
  if(user){
    res.render("users/create",{title:"Create User",error:"User already exists"})
  }
  let result = await User.create(name,email,password);
  if(result){
    res.redirect("/users")
  }
}

//go to edit user page(users-> edit.ejs)
exports.showEditForm = async (req,res)=>{
  const userId = req.params.id;
  // console.log('userId',userId);
  const user = await User.findById(userId);
  // console.log("user",user);
  res.render("users/edit3",{user,title:"Edit User",error:null})
}

exports.update = async(req,res)=>{
  const userId = req.params.id;
  const {name,email}=req.body;
  await User.update(userId,name,email);
  res.redirect("/users");
}

exports.delete = async (req,res)=>{
  await User.delete(req.params.id);
  res.redirect("/users");
}





