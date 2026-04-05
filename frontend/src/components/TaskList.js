
import React,{useEffect,useState} from "react";
import axios from "axios";

const API="http://localhost:8080/api/tasks";

function TaskList(){

 const[tasks,setTasks]=useState([]);
 const[title,setTitle]=useState("");
 const[description,setDescription]=useState("");

 useEffect(()=>{
  load();
 },[]);

 const load=async()=>{
  const res=await axios.get(API);
  setTasks(res.data);
 };

 const add=async()=>{
  await axios.post(API,{title,description});
  setTitle("");
  setDescription("");
  load();
 };

 return(
  <div>

   <h2>Add Task</h2>

   <input placeholder="Title"
   value={title}
   onChange={e=>setTitle(e.target.value)}/>

   <input placeholder="Description"
   value={description}
   onChange={e=>setDescription(e.target.value)}/>

   <button onClick={add}>Add</button>

   <h2>Task List</h2>

   <ul>
   {tasks.map(t=>(
    <li key={t.id}>
     <b>{t.title}</b> - {t.description}
    </li>
   ))}
   </ul>

  </div>
 );
}

export default TaskList;
