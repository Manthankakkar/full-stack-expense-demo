const express = require("express");
const router = express.Router();

const { createOrder ,createPremiumPayment} = require("../controllers/paymentController");
const authMiddleware=require("../middlewares/authmiddleware")
const {paymentSuccess}=require("../controllers/paymentSuccess")
const paymentController=require("../controllers/paymentController")

router.post("/create-order", createOrder)
router.post("/create-premium-order", createPremiumPayment);
router.post("/success", authMiddleware, paymentSuccess)
router.get("/status/:orderId", authMiddleware, paymentController.checkPaymentStatus);



module.exports = router