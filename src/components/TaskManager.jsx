import { useState } from "react";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";
import  "../App.css";
function TaskManager() {
    const [tasks, setTasks] = useState([]);
    const addTask =(text)=>{
        const newTasks={text,id:Date.now(),completed:false};
        setTasks([...tasks,newTasks]);

    }
    const toggleTask = (id)=>{
        setTasks(tasks.map((tasks)=>{
         return   tasks.id==id?{...tasks,completed:!tasks.completed}:tasks
        }))

    }

    return (
        <div className="p-4 max-w-2xl mx-auto bg-white shadow-md rounded ">
            <h1 className="text-2xl font-bold mb-4 text-center">Task Manager Component</h1>
             <TaskForm  addTask={addTask}/>
            <p className="mt-4 text-center">Task: {tasks.length}</p>
           <TaskList tasks={tasks} toggleTask={toggleTask} />
        </div>

    );
}
export default TaskManager;