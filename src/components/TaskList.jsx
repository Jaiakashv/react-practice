

export default function TaskList({tasks,toggleTask}) {
    return <ul className="task-list">
        
        {tasks.map((task)=> <li className={task['completed']==true&& 'completed'} onClick={()=> toggleTask(task['id'])}  key={task.id}>{task['text']} <span className="delete" >X</span>  </li>)}
    </ul>
}