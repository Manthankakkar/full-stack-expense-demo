const express=require("express")
const router=express.Router()
const {getexpenses,createexpense}=require("../controllers/expenseController")

router.get("/",getexpenses)
router.post("/",createexpense)

module.exports=router