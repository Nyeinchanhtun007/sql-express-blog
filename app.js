const express = require("express");
const path = require("path");

const dotenv = require("dotenv");
dotenv.config();
const app = express();

app.use(express.json())
app.set('view engine','ejs')
app.use(express.static("./public"))
app.use(express.urlencoded({extended:true}))
app.set("views",path.join(__dirname,"views"))

const userRoutes = require("./routes/userRoutes")
const postRoutes = require("./routes/postRoutes")
app.use("/users",userRoutes)
app.use("/posts",postRoutes)

app.get("/",(req,res)=>{
  res.render("index2",{title:"Home"})
})

const PORT = process.env.PORT || 4000;
const HOST = process.env.HOST || "localhost";

app.listen(PORT,HOST,()=>{
  console.log(`Server is running at http://${HOST}:${PORT}`);
})
