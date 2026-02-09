const { Model, Op } = require('sequelize');


class DurationModel extends Model {

     static init(sequelize, DataTypes) {
        return super.init({
          id: {
                type: DataTypes.INTEGER.UNSIGNED,
                autoIncrement: true,
                primaryKey: true
            },  
          duration: {
                type: DataTypes.STRING(100),
                allowNull: false
          }, 
          request_id: {
                type: DataTypes.INTEGER.UNSIGNED,
                allowNull: false
          },
          start_time: {
                type: DataTypes.STRING(100),
                allowNull: false
          },
          end_time: {
                type: DataTypes.STRING(100),
                allowNull: false
          }, 
    },{
            sequelize,
            modelName: 'DurationModel',
            tableName: 'durations',
            timestamps: true,
            underscored: true
      }); 
    }

    static associate(models) {
        DurationModel.belongsTo(models.Request, {
            foreignKey: 'request_id',
            as: 'request'
        });
    }

    static async createDuration(durationParams){
        return await this.create(durationParams)
    }
    
}

module.exports= DurationModel