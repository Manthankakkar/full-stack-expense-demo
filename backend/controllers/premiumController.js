// controllers/premiumController.js
const user = require("../models/user");
const Expense=require("../models/expense")

exports.leaderboard = async (req, res) => {
  try {
    // Fetch all users with their expenses
    const users = await user.findAll({
      include: [
        {
          model: Expense,
          attributes: ["expenseamount"], // only need amount
        },
      ],
    });

    // Calculate total expense for each user
    const leaderboardData = users.map(u => {
      const totalExpense = u.expenses.reduce((sum, e) => sum + e.expenseamount, 0);
      return {
        id: u.id,
        name: u.name,
        contact: u.contact,
        totalExpense,
      };
    });

    // Sort descending by totalExpense
    leaderboardData.sort((a, b) => b.totalExpense - a.totalExpense);

    res.status(200).json(leaderboardData);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};


