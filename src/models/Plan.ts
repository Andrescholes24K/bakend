
import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database';

class Plan extends Model {
  public id!: number;
  public name!: string;
  public price!: number;
  public duration!: number;
}

Plan.init({
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  name: {
    type: new DataTypes.STRING(128),
    allowNull: false,
  },
  price: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
  duration: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
}, {
  tableName: 'plans',
  sequelize,
});

export default Plan;
