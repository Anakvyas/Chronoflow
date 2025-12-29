
import './inputs.css'
import {useContext, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import {type Task} from '../../context/CreateContext';
import TaskContext from '../../context/CreateContext';
import getcolor from './colorPalette';

const Inputs = () => {
   const context = useContext(TaskContext);
   if(!context){
        throw new Error("Inputs must be used within a TaskProvider");
   }

   const {addtasks} = context;


    const [newTask, setNewTask] = useState<Task>({id:'', name:'', priority:0, dependencies:[], job:'',color:'',left:0,top:0});
    const [threadpoolsize, setThreadpoolsize] =  useState<number>(4);

    const handleaddtask = (newTask:Task)=>{
        try{
            if(!newTask.name || !newTask.job){
                alert("Task name and job description are required.");
                return;
            }
            const newid = uuidv4();

            const taskWithId: Task = {
                ...newTask,
                id: newid,
                color: getcolor(),
            };
            addtasks(taskWithId);
            newTask && setNewTask({id:'', name:'', priority:0, dependencies:[], job:'',color:'',left:0,top:0});
        }catch(err:any){
            console.error("Error adding task:", err.message);
        }
    }

    return (
        <div className="inputs-container">
            <div style={{display:'flex',flexDirection:'column',alignItems:'stretch',marginBottom:'1rem'}}>
                <span style={{fontWeight:'bold',fontSize:'1.5rem'}}>Input Section </span>
                <p style={{color:'gray'}}>Add tasks to the workspace</p>
            </div>
            <form>
                <div style={{display:'flex',flexDirection:'column'}}><span className='' style={{'fontWeight':500}}>Size of Thread Pool :: </span> <input type='number' placeholder='4' value={threadpoolsize} onChange={(e)=>setThreadpoolsize(Number(e.target.value))}/></div>
                <div className='add-tasks-section' style={{marginTop:'1.5rem',borderTop:'1px solid #ccc',paddingTop:'0.7rem'}}>
                    <h2>Add Tasks</h2>
                    <div className='input' style={{padding:'0.5rem' , flexDirection:'column', display:'flex', gap:'0.75rem',}}>
                    <span className='' style={{'fontWeight':500}}>Task Name :: </span> <input type='text' placeholder='Task 1' style={{padding:'5px'}} value={newTask?.name} onChange={(e)=>setNewTask({...newTask, name:e.target.value})}/>
                    <span className='' style={{'fontWeight':500}}>Priority :: </span> <input type='number' placeholder='1' style={{padding:'5px'}} value={newTask?.priority} onChange={(e)=>setNewTask({...newTask, priority:Number(e.target.value)})}/>
                    <span className='' style={{'fontWeight':500}}> Task Description :: </span><input type='text' placeholder=' Open a website.. 'style={{padding:'5px'}} value={newTask?.job} onChange={(e)=>setNewTask({...newTask,job:e.target.value})}></input>
                    <button type='button' className='add-btn' onClick={()=>handleaddtask(newTask)}>+ Add Task</button>
                </div>
                </div>
            </form>
        </div>
    );
}

export default Inputs;
