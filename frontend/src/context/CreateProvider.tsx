import { useState, type ReactNode } from 'react';
import TaskContext, { type Task } from './CreateContext';
import {socket} from './socket'

type ProviderProps = {
    children: ReactNode;
};

const CreateProvider = ({ children }: ProviderProps) => {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [Execution, setExecution] = useState<boolean>(false);
    const addtasks = (task: Task) => {
        setTasks((prev) => [...prev, task]);
    }


    return (
        <TaskContext.Provider value={{ tasks, addtasks, setTasks, Execution, setExecution, socket }}>
            {children}
        </TaskContext.Provider>
    );
}

export default CreateProvider;
