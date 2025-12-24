import React, { use } from "react";
import { useState } from "react";
function EventHandling() {
   const [message,setMessage]= useState("");
   const handleChange=(event)=>{
    setMessage(event.target.value)
   }
const handleSubmit=(event)=>{
    console.log(event.target.name.value);
    console.log(event.target.email.value);
    event.preventDefault();
}
return <>
{/* onchange */}
<h1>Event Handling in React</h1>
<input type="text" onChange={handleChange} placeholder="enter msg" />
<p>{message}</p>
{/* onsubmit */}
<h1>Simple Form</h1>
<form onSubmit={handleSubmit}>
    <input type="text" name="name" placeholder="enter name"/>
    <input type="email" name="email" placeholder="enter email"/>
    <button type="submit">Submit</button>
</form>
</>



}

export default EventHandling;