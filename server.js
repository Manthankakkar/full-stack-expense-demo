const express = require("express");
const app = express();
const port = 3000;
const cors = require("cors");
require('dotenv').config();

const Download = require('./models/download');
const User = require('./models/user');
const Expense = require("./models/expense");

// relations
User.hasMany(Download, { foreignKey: 'userId', onDelete: 'CASCADE' });
Download.belongsTo(User, { foreignKey: 'userId' });







const path = require('path');


app.use(express.static(path.join(__dirname, '../frontend')))

const db = require("./config/db");
const userRoute = require("./routes/userRoutes");
const expenseRoute = require("./routes/expenseRoutes");
const password=require("./routes/password")




app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cors());
app.use(express.static('public'))

// Associations
User.hasMany(Expense, { foreignKey: "userId", onDelete: "CASCADE" });
Expense.belongsTo(User, { foreignKey: "userId" });

// Routes
app.use("/api/user", userRoute);
app.use("/api/expense", expenseRoute);
app.use("/api/payments", require("./routes/paymentRoutes"));
app.use("/api/premium", require("./routes/premiumRoutes"));
app.use("/passwords",password)




db.sync()
  .then(() => {
    console.log("DB is synced");
    app.listen(port, () => {
      console.log(`App is running on port ${port}`);
    });
  })
  .catch((err) => {
    console.error("Some error occurred", err);
  });
