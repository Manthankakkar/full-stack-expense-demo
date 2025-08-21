const express=require("express")
const router=express.Router()
const {getexpenses,createexpense, deleteexpense}=require("../controllers/expenseController")
const authmiddleware=require("../middlewares/authmiddleware")

router.get("/",authmiddleware,getexpenses)
router.post("/",authmiddleware,createexpense)
router.delete("/:id",authmiddleware,deleteexpense)

module.exports=router