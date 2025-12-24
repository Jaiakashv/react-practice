import { use, useState } from "react";

function StateExample() {
const [count,setCount] = useState(0);
console.log("StateExample component rendered");
const handleClick = ()=>{
    setCount(count +1);
}
    return (
        <>
        <h1>State Example Component</h1>
        <h3>counter {count}</h3>
        <button style={{backgroundColor:'green', border:'none', padding:10, borderRadius:5}} onClick={handleClick} >Increment</button>
        
        </>
    );
}
export default StateExample;