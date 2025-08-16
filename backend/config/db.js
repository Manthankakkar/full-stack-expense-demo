const {Sequelize}=require("sequelize")

const db=new Sequelize("expensedb","root","Manthan123",{
    host:"localhost",
    dialect:"mysql",
    logging:false
})

db.authenticate()
.then(()=>{
    console.log("d is connected")
})
.catch((err)=>{
    console.log("some error has occured")
})

module.exports=db