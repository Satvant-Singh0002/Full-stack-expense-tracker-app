const db=require('../utils/db-connection');
const Expense = require('../models/expenseModels');

const addExpense=async(req,res)=>{
    try {
        const {name,amount,description,category}=req.body;
        const expense=await Expense.create({
            name:name,
            amount:amount,
            description:description,
            category:category
        })
        res.status(200).json({
            message:"expense created in database"
        });
     
    } catch (error) {
        console.log(error);
        res.status(500).send('error while creating expense');
        
    }
}
const getExpenses = async(req,res)=>{
    try {

        const expenses = await Expense.findAll();

        res.status(200).json(expenses);

    } catch(error) {

        console.log(error);
        res.status(500).send('error while fetching expenses');

    }
}
const deleteExpense = async (req, res) => {
    try {

        const expenseId = req.params.id;

        await Expense.destroy({
            where: {
                expense_id: expenseId
            }
        });

        res.status(200).json({
            message: "Expense deleted successfully"
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Error deleting expense"
        });
    }
};
module.exports={addExpense,
    getExpenses,
    deleteExpense
}