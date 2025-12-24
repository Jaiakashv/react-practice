import React, { useState } from 'react'
import { useMemo } from 'react';
const items = ['Apple', 'Banana', 'Orange', 'Mango', 'Pineapple', 'Grapes', 'Strawberry', 'Blueberry', 'Watermelon', 'Papaya'];

export default function useMemoExample() {
    const [search , setSearch] = useState("");
    const [counter , setCounter] = useState(0);
    const filterItems = useMemo(()=>{
        return items.filter((item)=> item.includes(search))
    }, [search])

    return <div className='container mb-6 border border-black-500 border rounded p-4' style={{marginTop:'30px'}}>
        <h1>useMemo Example Component</h1>
        <input onChange={(e)=>setSearch(e.target.value)} type="text" placeholder="Search Fruits" />
        <h2>filtered items</h2>
        <ul>{filterItems.map(item=><li>{item}</li>)}</ul>
        <h3>Counter: {counter}</h3>
        <button onClick={()=>setCounter(counter+1)}>increase counter</button>
    </div>


}