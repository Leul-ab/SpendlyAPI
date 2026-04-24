import prisma from '../../prisma/client.js';


//create transaction
export const createTransaction = async (data, userId) =>{
    const {amount, type, categoryId, description, date} = data;

    return await prisma.transaction.create({
        data:{
            amount: parseFloat(amount),
            type,
            categoryId,
            description,
            date: new Date(date),
            userId,
        },
    });
};


//get all transactions
export const getTransaction = async (userId) =>{
    return await prisma.transaction.findMany({
        where: { userId },
        include: {
            category: true,
        },
        orderBy: {
            date: 'desc',
        },
    });
};


//delete transaction
export const deleteTransaction = async (id, userId) =>{
    return await prisma.transaction.deleteMany({
        where: {
            id: Number(id),
            userId,
        },
    });
};