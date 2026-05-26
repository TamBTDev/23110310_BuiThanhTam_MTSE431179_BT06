const { Sequelize } = require('sequelize');
require('dotenv').config();
// Cau hinh Sequelize cho MySQL
const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        dialect: 'mysql',
        logging: false
}
);
// Kiem tra ket noi DB khi khoi dong
const connection = async () => {
    try {
        await sequelize.authenticate();
        console.log("Connected to MySQL successfully!");
    } catch (error) {
    console.error("Unable to connect to MySQL:", error);
    }
}
module.exports = { sequelize, connection };