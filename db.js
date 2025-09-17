// db.js
const mysql = require('mysql2');

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'root', // Your MySQL password
    database: 'todo_app'
});

module.exports = pool.promise();
