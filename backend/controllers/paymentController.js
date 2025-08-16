// controllers/paymentController.js
const { Cashfree, CFEnvironment } = require("cashfree-pg");

// ✅ Initialize Cashfree client
const cashfree = new Cashfree(
  CFEnvironment.SANDBOX, // Change to PRODUCTION when live
  "TEST430329ae80e0f32e41a393d78b923034", // API Key
  "TESTaf195616268bd6202eeb3bf8dc458956e7192a85" // API Secret
);

// ✅ Create Order Controller
exports.createOrder = async (req, res) => {
  try {
    const { orderAmount, orderCurrency, orderId, customerId, customerPhone } = req.body;

    if (!orderAmount || !orderCurrency || !orderId || !customerId || !customerPhone) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    // Optional: Expiry Date (1 hr later)
    const expiryDate = new Date(Date.now() + 60 * 60 * 1000).toISOString();

    // ✅ Order Request Body
    const request = {
      order_amount: orderAmount,
      order_currency: orderCurrency,
      order_id: orderId,
      order_expiry_time: expiryDate,
      customer_details: {
        customer_id: customerId,
        customer_phone: customerPhone,
      },
    };

    // ✅ Call Cashfree API
    const response = await cashfree.PGCreateOrder(request);

    console.log("Order created successfully:", response.data);

    // ✅ Send response to frontend
    return res.status(200).json(response.data);

  } catch (err) {
    console.error("Error creating order:", err.response?.data || err.message);
    return res.status(500).json({
      error: err.response?.data?.message || "Failed to create order",
    });
  }
};





exports.createPremiumPayment = async (req, res) => {
  try {
    const { userId } = req.body; // get from frontend
    const orderId = "order_" + Date.now();

    const request = {
      order_id: orderId,
      order_amount: 2000,
      order_currency: "INR",
      customer_details: {
        customer_id: userId || "guest_" + Date.now(),
        customer_email: "test@example.com",
        customer_phone: "9999999999"
      },
      returnUrl: 'http://localhost:3000/api/expense'
    };

    // ✅ Correct API call
    const response = await cashfree.PGCreateOrder(request);

    console.log("✅ Premium order created:", response.data);
    

    // ✅ Send sessionId to frontend
    res.status(200).json({
      paymentSessionId: response.data.payment_session_id
    });

  } catch (err) {
    console.error("❌ Error in createPremiumPayment:", err.response?.data || err.message);
    res.status(500).json({
      error: err.response?.data?.message || "Failed to create premium payment"
    });
  }
};
