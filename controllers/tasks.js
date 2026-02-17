const Task = require("../models/Task");

const getAllTasks = async (req,res)=>{
    try {
        const tasks = await Task.find({});
        res.status(200).json({tasks,amount:tasks.length});
    }catch(err){
        res.status(500).send(err.message);
    }
}

const createTask = async (req,res)=>{
    try{
        const task = await Task.create(req.body)
        res.status(200).json({task});
    }catch(err){
        res.status(500).send(err.message);
    }
}

const getTask = async (req,res)=>{
    try {
        const task = await Task.findById(req.params.id)
        res.status(200).json({task})
    }catch(CastError){
        res.status(404).json({"message":"task nao encontrada"})
    }
}

const updateTask = async (req,res)=>{
    try{
        await Task.findOneAndUpdate({_id:req.params.id},{name:req.body.name,completed:req.body.completed},
            {new:true, runValidators:true}
        );
    res.json({"message":"atualizado"})
    }catch(CastError){
        res.status(404).json({"message":"task nao encontrada"})
    }
}
const deleteTask = async (req,res)=>{
    try {
        const task = await Task.deleteOne({_id:req.params.id})
        res.status(200).send("apagado")
    }catch(CastError){
        res.status(404).json({"message":"task nao encontrada"})
    }
}

module.exports = {getAllTasks , createTask , deleteTask , getTask , updateTask}
