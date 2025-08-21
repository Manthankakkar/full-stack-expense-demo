const expense = require("../models/expense");
const { sequelize } = require("../config/db");

const getexpenses = async (req, res) => {
  try {
    const expenses = await expense.findAll({ where: { userId: req.existing.id } });
    if (expenses.length === 0) {
      return res.status(200).json({ mess: "user has not created any expense yet" });
    }
    return res.status(200).json(expenses);
  } catch (err) {
    return res.status(500).json({ mess: "an error occured while fetching expenses" });
  }
};

const createexpense = async (req, res) => {

  try {
    const { expenseamount, description, category } = req.body;
    if (!expenseamount || !description || !category) {
      return res.status(400).json({ mess: "cant create empty expense" });
    }

    

    const newexpense = await expense.create(
      { expenseamount, description, category, userId: req.existing.id },
  
    );

  
    return res.status(200).json({ mess: "new expense has been created", newexpense });
  } catch (err) {
    
    return res.status(500).json({ mess: "an error occured while creating expense" });
  }
};

const deleteexpense = async (req, res) => {

  try {
    
    const { id } = req.params;

    const deleted = await expense.destroy(
      { where: { id, userId: req.existing.id } ,},
    
    );

    if (deleted === 0) {
    
      return res.status(400).json({ mess: "no expense with given id found" });
    }


    res.status(200).json({ mess: "expense deleted successfully" });
  } catch (err) {
    
    return res.status(500).json({ err });
  }
};

module.exports = {
  getexpenses,
  createexpense,
  deleteexpense,
};
