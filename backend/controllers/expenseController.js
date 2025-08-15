const expense=require("../models/expense")

const getexpenses=async (req,res)=>{
    try{
        const expenses=await expense.findAll()
        if (expenses.length==""){
            return res.status(200).json({mess:"user has not created any expense yet"})
        }
        return res.status(200).json(expenses)

}catch(err){

   return  res.status(500).json({mess:"an error occured while fetchig expenses"})
}
}

const createexpense= async (req,res)=>{
   try{ const {expenseamount,description,category}=req.body
    if (!expenseamount || !description || !category){
        return res.status(400).json({mess:"cant create empty expense"})

    }
    const newexpense=await expense.create({expenseamount,description,category})
   return res.status(200).json({mess:"new expense has been created",newexpense})
   }catch(err){
   return res.status(500).json({mess:"an error occured while creating expense "})
   }

}

module.exports={
    getexpenses,
    createexpense
}