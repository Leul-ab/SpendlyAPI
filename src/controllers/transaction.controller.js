import { createTransaction, getTransaction, deleteTransaction } from "../service/transaction.service.js";

//create
export const create = async (req, res) =>{
    try{
        const transaction = await createTransaction(req.body, req.user.id);
        res.status(201).json({message: "Transaction created", data: transaction,});
    }catch (error){
        res.status(500).json({message: "Error creating transaction", error: error.message,});
    }
};

//get all
export const getAll = async (req, res) =>{
    try{
        const transactions = await getTransaction(req.user.id);

        res.status(200).json({message: "Transactions retrieved", data: transactions,});
    }catch (error){
        res.status(500).json({message: "Error retrieving transactions", error: error.message,});
    }
};

//delete
export const remove = async (req, res) =>{
    try{
        const transaction = await deleteTransaction(req.params.id, req.user.id);

        res.status(200).json({message: "Transaction deleted", data: transaction,});
    }catch (error){
        res.status(400).json({message: error.message});
    }
};