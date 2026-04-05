
import React from "react";
import TaskList from "./components/TaskList";

function App(){
 return(
  <div style={{padding:"40px",fontFamily:"Arial"}}>
   <h1>Task Manager (Spring Boot + React + MySQL)</h1>
   <TaskList/>
  </div>
 );
}

export default App;
