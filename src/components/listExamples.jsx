import {useState} from 'react';
function ListExamples() {
    const items = ['Apple', 'Banana', 'Orange', 'Mango'];  
    return <>
    <h1>List Examples</h1>
    <ul>
        {items.map((item,index)=>{
            return <li key={index}>{item}</li>
        })}
        
    </ul>
    
    </>
}

export default ListExamples;