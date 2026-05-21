const mysql = require("mysql");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "CWSMS3",
});

db.connect((error) => {
  if (error) {
    console.log("Database connection failed:", error);
  } else {
    console.log("MySQL database connected successfully");
  }
});

module.exports = db;