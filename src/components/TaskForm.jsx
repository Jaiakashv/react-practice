import { useState } from "react";


export default function TaskForm({addTask}) {
    const [value,setvalue]=useState("");

    
    const handleSubmit=(event)=>{
        event.preventDefault();
        if(value.trim()){
            console.log("form submitted",value);
            addTask(value);
            setvalue("");   
        }
    }
    return(
        <form action="" onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-md mx-auto my-8">
            <input type="text" value={value} onChange={(e)=>setvalue(e.target.value)} placeholder="Enter Your Task" className="border border-gray-300 rounded px-4 py-2" />
            <button type="submit" className="bg-sky-500 hover:bg-sky-700 text-white font-bold py-2 px-4 rounded">Add Task</button>
        </form>
    );
}