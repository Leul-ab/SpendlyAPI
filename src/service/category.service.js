import { create } from 'domain';
import prisma from '../../prisma/client.js';


//create
export const createCategory = async (name, userId) =>{
    return await prisma.category.create({
        data:{
            name,
            userId
        },
    });
};


//get all categories
export const getCategories = async (userId) =>{
    return await prisma.category.findMany({
        where:{
            OR:[
                {userId: userId}, // user-specific categories
                {userId: null} // global categories
            ],
        },
        orderBy:{
            name: 'asc'
        },
    });
};

//delete category
export const deleteCategory = async (id, userId) =>{
    return await prisma.category.deleteMany({
        where:{
            id: Number(id),
            userId: userId,
        },
    });
};