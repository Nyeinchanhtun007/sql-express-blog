const mysql = require("mysql2");

const  pool = mysql.createPool({
    host:"localhost",
    user:"root",
    password:"",
    database:"express_db"
})

module.exports = pool.promise();

//step 1 => create project
//step 2 => npm init -y
//step 3 => npm i express 
//step 4 => create config database.js