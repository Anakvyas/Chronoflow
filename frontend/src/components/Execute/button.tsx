import React,{useContext, useEffect} from 'react';
import { Play } from 'lucide-react';
import './execute.css'
import TaskContext from '../../context/CreateContext';
// import 
const Button = () => {
    const context =  useContext(TaskContext);
    if(!context){
        return;
    }

    const {Execution, setExecution,socket,tasks} = context;
    useEffect(()=>{
        if(Execution == true){
            socket.emit('sendInput',tasks);
        }

    },[Execution,socket,tasks])

    return (
        <div>
            <button className='execute-button' style={{border:'none',color:'white',width:'140px',padding:'10px',borderRadius:'20px',display:'flex',flexDirection:'row',alignItems:'center',justifyContent:'space-evenly'}} onClick={()=>(setExecution(true))}><Play/> Execute</button>
        </div>
    );
}

export default Button;
