import {DataTypes, Model} from 'sequelize';
import sequelize from '../db.js';

class Usuario extends Model {}

Usuario.init({
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nombre: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    apellido: {
        type: DataType.STRING,
        allowNull: false,
    },
    usuario: {
        type: DataType.STRING,
        allowNull: false,
        unique: true,
    },
    fecha_alta: {
        type: DataType.DATE,
        allowNull: false,
        defaultValue: DataType.NOW,
    },

}, {
    sequelize,
    modelName: 'Usuario',
    tableName: 'usuarios',
    timestamps: false, // No se crean automáticamente los campos createdAt y updatedAt
}
)

export default Usuario;
