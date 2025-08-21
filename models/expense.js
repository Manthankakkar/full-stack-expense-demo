const {DataTypes}=require("sequelize")
const sequelize=require("../config/db")

const expense=sequelize.define("expense",{
expenseamount:{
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



},{
    timestamps:true,
    tableName:"expense"
})
module.exports=expense