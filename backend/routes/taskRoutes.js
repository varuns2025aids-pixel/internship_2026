const express=require('express');
const router=express.Router();
const {createTask,getTasks,getTaskById,updateTask,deleteTask}=require('../controller/taskControllers');
router.post('/create',createTask);
router.get('/all',getTasks);
router.get('/:id', getTaskById);
router.put('/:id', updateTask);
router.delete('/:id', deleteTask);
module.exports=router
