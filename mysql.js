const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',      
  user: 'root',            
  password: '', 
  database: 'bms' 
});

// Connect
connection.connect((err) => {
  if (err) {
    console.error('Connection failed: ', err.stack);
    return;
  }
  console.log('Connected as ID: ' + connection.threadId);
});

module.exports = connection;