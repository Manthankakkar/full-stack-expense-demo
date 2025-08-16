const User=require("../models/user")

exports.paymentSuccess= async(req,res)=>{
try{ 
    const userId=req.existing.id 
    const user=await User.findByPk(userId)
    if (!user){
        res.status(404).json({mess:"cant find the user"})
    }
    user.isPremium=true
   await  user.save();
   res.status(200).json({mess:"User upgraded to Premium"})

}catch(err){
    console.log(err)
    res.status(500).json({err:err.message})


}
}