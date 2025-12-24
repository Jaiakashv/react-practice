import React from "react";

function PropsExample(props){ 
    return(
        <>
        <h1>hello this is props</h1>
        <p>{props.title}</p> {/* Accessing the title prop */}   
        <p>This Techstack is based on {props.technology}</p> {/* Accessing the technology prop */}   
        </>
    );
}
export default PropsExample;