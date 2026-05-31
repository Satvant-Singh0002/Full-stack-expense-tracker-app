const db=require('../utils/db-connection');
const {Sequelize,DataTypes}=require('sequelize');

const expense=db.define('expense',{
    expense_id:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true,
        allowNull:false
    },
    name:{
        type:DataTypes.STRING,
        allowNull:false

    },
    amount:{
        type:DataTypes.INTEGER,
        allowNull:false

    },
    description:{
        type:DataTypes.STRING,
        allowNull:false

    },
    category:{
        type:DataTypes.STRING,
        allowNull:false

    }
})
module.exports=expense;