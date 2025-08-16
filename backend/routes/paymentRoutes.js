const express = require("express");
const router = express.Router();
const { createOrder ,createPremiumPayment} = require("../controllers/paymentController");
const authMiddleware=require("../middlewares/authmiddleware")
const {paymentSuccess}=require("../controllers/paymentSuccess")

router.post("/create-order", createOrder)
router.post("/create-premium-order", createPremiumPayment);
router.post("/success", authMiddleware, paymentSuccess)

module.exports = router;
