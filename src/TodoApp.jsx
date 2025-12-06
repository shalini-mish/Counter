import { useState , useEffect } from "react";
function TodoApp()
{
    const [Count , setCount] = useState(0);
    useEffect (
        ()=> {
            console.log("Count Update" , Count); },
            [Count]
        
    );

return(
    <div>
        <h1>COUNT APP</h1>
    <p>current count : {Count}</p>
    <button onClick={ ()=>setCount(Count + 1)}>Increase</button>
    <button onClick={ ()=>setCount(Count - 1)}>Decrease</button>

    </div>
);
    

}
export default TodoApp;
