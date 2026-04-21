import { Sequelize } from "./db.js";

async function main() {
 try {
 await sequelize.authenticate();
 console.log('✔ Conexión establecida con la base de datos');
 } catch (error) {
 console.error('❌ Error al conectar con la base de datos:', error);
 }
}
main();