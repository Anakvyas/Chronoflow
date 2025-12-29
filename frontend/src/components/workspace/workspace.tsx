import { useContext, useEffect, useRef, useState } from 'react';
import './workspace.css';
import TaskContext, { type Task } from '../../context/CreateContext';

const NODE_SIZE = 60
const Workspace = () => {
    const context = useContext(TaskContext);
    const containerRef = useRef<HTMLDivElement>(null);
    const [selectednode, setselectednode] = useState<string>("");
    if (!context) {
        throw new Error("Workspace must be used within a TaskProvider");
    }
    const { tasks, setTasks } = context;

    useEffect(() => {
        if (!tasks) {
            return;
        }

        if (!containerRef.current) {
            return;
        }


        const { width, height } = containerRef.current.getBoundingClientRect();

        const updatedtask = tasks.map((task: Task) => {
            if (task.top === 0 && task.left === 0) {
                const left = Math.floor(Math.random() * (width - 60));
                const top = Math.floor(Math.random() * (height - 60));
                return {
                    ...task,
                    left,
                    top,
                }
            }
            return task;
        })
        setTasks(updatedtask)
    }, [tasks.length]);

    { console.log(tasks) }

    const handlenodeclick = (id: string) => {
        if (selectednode == "") {
            setselectednode(id);
            return;
        }

        if (selectednode !== id) {
            tasks.map((task: Task) => (
                (task.id == selectednode ?
                    task.dependencies.push(id) : ""
                )
            ))
        }
        setselectednode("")
    }

    { console.log(tasks) }


    return (
        <div className='workspace-container' >
            <span style={{ fontSize: '2rem', fontWeight: 'bolder' }}>Workspace</span>
            <span style={{ color: 'gray', fontStyle: 'italic', fontSize: '1.2rem' }}>Click a task to select it, then click another task to create a dependency.</span>

            <div style={{width:'100%',height:'80%',padding:'10px'}} ref={containerRef}>


                <svg
                    width="100%"
                    height="100%"
                    style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        pointerEvents: "none",
                        zIndex: 1,
                    }}
                >
                    <defs>
                        <marker
                            id="arrow"
                            markerWidth="10"
                            markerHeight="10"
                            refX="10"
                            refY="5"
                            orient="auto"
                        >
                            <path d="M0,0 L10,5 L0,10 Z" fill="black" />
                        </marker>
                    </defs>

                    {tasks.map(task =>
                        task.dependencies.map(depId => {
                            const target = tasks.find(t => t.id === depId);
                            if (!target) return null;
                            const dx = target.left - task.left;
                            const dy = target.top - task.top;
                            const length = Math.sqrt(dx * dx + dy * dy);

                            const offsetX = (dx / length) * (NODE_SIZE / 2);
                            const offsetY = (dy / length) * (NODE_SIZE / 2);

                            return (
                                <line
                                    key={`${task.id}-${depId}`}
                                    x1={task.left + NODE_SIZE / 2}
                                    y1={task.top + NODE_SIZE / 2}
                                    x2={target.left + NODE_SIZE / 2 - offsetX}
                                    y2={target.top + NODE_SIZE / 2 - offsetY}
                                    stroke="black"
                                    strokeWidth={2}
                                    markerEnd="url(#arrow)"
                                />

                            );
                        })
                    )}
                </svg>

                {tasks.map(task => (
                    <div
                        key={task.id}
                        onClick={() => handlenodeclick(task.id)}
                        className={`node ${task.id === selectednode ? "active" : ""}`}
                        style={{
                            backgroundColor: task.color,
                            width: NODE_SIZE,
                            height: NODE_SIZE,
                            borderRadius: "50%",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            position: "absolute",
                            left: task.left,
                            top: task.top,
                            cursor: "pointer",
                            zIndex: 5,
                        }}
                    >
                        {task.name}
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Workspace;
