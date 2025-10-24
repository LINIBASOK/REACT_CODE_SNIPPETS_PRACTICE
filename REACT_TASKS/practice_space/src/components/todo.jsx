// Task 2: Todo List
// Task: Create a simple Todo List where you can add and remove tasks.
import React, { useState } from "react"
import './todo.scss'
const Todo = () => {
    const [task, setTask] = useState("");
    const [addedtask, setaddedtask] = useState([]);
    const addTask=()=>{
        setaddedtask([...addedtask,task]);
        setTask("");
    }
    const removeTask = (index) => {
        setaddedtask(addedtask.filter((_, i) => i !== index))
    }
    return (

        <>
            <input type='text' placeholder="Enter Your Tasks"
                value={task}
                onChange={(e) => setTask( e.target.value )}></input>
                <button className="btn" onClick={()=>addTask()}>Add Task</button>
                
            <ul >
               
                   { addedtask.map((shwtask,index) => ( <li key={index}>
                        {shwtask}
                    <button className='btn'
                    onClick={()=>removeTask(index)} 
                    >REMOVE TASK</button>
                </li>))}
                        
                    

            </ul>
        </>
    )
}
export default Todo