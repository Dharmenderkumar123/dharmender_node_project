// const mysql = require('mysql2');
const { Sequelize } = require('sequelize');
const dotenv = require('dotenv');


dotenv.config();

// Create the Sequelize instance
const sequelize = new Sequelize(
  process.env.DB_NAME, 
  process.env.DB_USER, 
  process.env.DB_PASSWORD || '', 
  {
    host: process.env.DB_HOST,
    dialect: 'mysql',
    logging: false // Set to console.log if you want to see the SQL in terminal
  }
);

// Test the connection
sequelize.authenticate()
  .then(() => console.log('✅ Sequelize connected to MySQL'))
  .catch(err => console.error('❌ Sequelize connection error:', err));

module.exports = sequelize;


// dotenv.config();
// const db = mysql.createConnection({
//   host: process.env.DB_HOST,
//   user: process.env.DB_USER,
//   password: process.env.DB_PASSWORD || '',
//   database: process.env.DB_NAME,
//   waitForConnections: true,
//   connectionLimit: 10,
//   queueLimit: 0
// });

// console.log(`DB: name : ${process.env.DB_NAME}`)

// db.connect((err) => {
//   if (err) {
//     console.log('❌ Error connecting to MySQL:', err.message);
//     process.exit(1); // stop app if DB fails
//   }
//   console.log('✅ Connected to MySQL database!');
// });


// module.exports = db;
