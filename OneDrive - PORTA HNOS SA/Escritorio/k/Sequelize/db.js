import { Sequelize } from "sequelize";

const sequelize = new sequelize({
    dialect: 'sqlite',
    storage: './data/db.sqlite'
})