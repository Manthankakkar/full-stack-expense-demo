const { Cashfree, CFEnvironment } = require("cashfree-pg");

const cashfree = new Cashfree(
  CFEnvironment.SANDBOX,
  "TEST430329ae80e0f32e41a393d78b923034",
  "TESTaf195616268bd6202eeb3bf8dc458956e7192a85"
);

exports.createOrder = async (orderAmount, orderCurrency, orderId, customerId, customerPhone, customerEmail, customerName) => {
  try {
   
    const expiryDate = new Date(Date.now() + 60 * 60 * 1000);
    const formattedExpiryDate = expiryDate.toISOString();

    const request = {
      order_amount: orderAmount,
      order_currency: orderCurrency,
      order_id: orderId,
      customer_details: {
        customer_id: customerId,
        customer_phone: customerPhone,
        customer_email: customerEmail,
        customer_name: customerName,
      },
      order_meta: {
        return_url: "http://localhost:3000/payment-status?order_id={order_id}", // redirect after payment
      },
      order_expiry_time: formattedExpiryDate, // optional
    };

    // Call Cashfree API
    const response = await cashfree.PGCreateOrder(request);
    console.log("✅ Order created successfully:", response.data);

    return response.data;
  } catch (err) {
    console.error("❌ Error creating order:", err.response?.data || err.message);
    throw err;
  }
};
