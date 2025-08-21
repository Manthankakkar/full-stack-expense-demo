const User=require("../models/user")




exports.verifyPayment = async (req, res) => {
  try {
    const { order_id } = req.body;

    // Call Cashfree API to fetch order details
    const response = await cashfree.PGFetchOrder(order_id);

    const orderStatus = response.data.order_status; // "PAID", "FAILED", "ACTIVE"

    if (orderStatus === "PAID") {
      // Save to DB: payment success
      return res.json({ success: true, message: "Payment successful" });
    } else {
      // Save to DB: payment failed
      return res.json({ success: false, message: "Payment failed" });
    }
  } catch (err) {
    console.error("Error verifying payment:", err.response?.data || err.message);
    res.status(500).json({ success: false, message: "Verification failed" });
  }
};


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