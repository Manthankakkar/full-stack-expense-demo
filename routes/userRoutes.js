const express=require("express")
const router=express.Router()
const {registerUser,loginUser,user}=require("../controllers/userController")
const authmiddleware=require("../middlewares/authmiddleware")




// router.get("/",)
// router.get("/:id")
router.post("/signup", registerUser)
router.post("/login",loginUser)
router.get("/me",authmiddleware,user)



module.exports=router