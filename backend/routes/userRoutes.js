const express=require("express")
const router=express.Router()
const {registerUser,loginUser}=require("../controllers/userController")
const authmiddleware=require("../middlewares/authmiddleware")




// router.get("/",)
// router.get("/:id")
router.post("/signup", registerUser)
router.post("/login",loginUser)


module.exports=router