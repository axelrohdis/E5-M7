const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        dialect: "postgres",
        logging: false,
    }
)

async function conectarDB() {
    try {
      await sequelize.authenticate();
      console.log("Conexión a la base de datos establecida.");
    } catch (error) {
      console.error("Error al conectar:", error);
    }
  }
  
  conectarDB();
  
  module.exports = sequelize;