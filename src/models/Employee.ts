
import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database';

class Employee extends Model {
  public id!: number;
  public name!: string;
  public role!: string;
}

Employee.init({
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  name: {
    type: new DataTypes.STRING(128),
    allowNull: false,
  },
  role: {
    type: new DataTypes.STRING(128),
    allowNull: false,
  },
}, {
  tableName: 'employees',
  sequelize,
});

export default Employee;
