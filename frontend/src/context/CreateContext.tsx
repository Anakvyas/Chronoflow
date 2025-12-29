import { createContext } from "react";
import { Socket } from "socket.io-client";
export interface Task{
  id:string,
  name:string,
  priority:number,
  dependencies:string[],
  job:string,
  color: string,
  left:number,
  top:number,
}

export type TaskContextType = {
  tasks: Task[];
  addtasks: (task: Task) => void;
  setTasks:React.Dispatch<React.SetStateAction<Task[]>>
  Execution:boolean,
  setExecution:React.Dispatch<React.SetStateAction<boolean>>
  socket:Socket,
};
const TaskContext = createContext<TaskContextType | null>(null);

export default TaskContext;