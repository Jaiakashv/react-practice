import { useRef } from "react";
export default function UseLayoutEffectExample() {
    const inputRef = useRef();
    const handleFocus = ()=>{
        inputRef.current.focus();
    }
    return <div className="container border border-black-500 rounded p-4" style={{marginTop:'30px'}}>
        <h2>Use Layout Effect Example Component</h2>
        <input ref={inputRef} type="text" placeholder="click the button to focus me" />
        <button className="button-style" onClick={handleFocus} >Focus The Input</button>
    </div>
}

// useref can have the ref of dom elements and we can manipulate those elements directly using useref.