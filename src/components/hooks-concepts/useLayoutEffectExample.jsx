import { useLayoutEffect, useState } from "react"

export default function UseLayoutEffectExample() {
    const [color , setColor] = useState("red");
    useLayoutEffect(()=>{
        document.body.style.backgroundColor = color;

    }, [color]);


    return <div className='container border border-black-500 rounded p-4' style={{marginTop:'30px'}}>
        <h1>UseLayoutEffectExample</h1>
        <button className="button-style" onClick={()=>setColor("white")}>change bg</button>
    </div>
}



// we should not use API useLayoutEffect in the server side rendering because it will cause a warning.
// useLayoutEffect is similar to useEffect, but it fires synchronously after all DOM mutations.
//we can use it for layout calculations, DOM measurements, or to synchronously re-render the component before the browser has a chance to paint.