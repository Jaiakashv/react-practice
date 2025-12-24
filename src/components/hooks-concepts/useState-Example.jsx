import { useState } from 'react';

function useStateExample() {
    const [isVisible , setIsVisible]= useState(false); // State to track visibility
    function handleClick(){
        setIsVisible(!isVisible) // Toggle the visibility state
    }
    return <div className='container mb-6 border border-black-500 border rounded p-4 '>
        <button onClick={handleClick} className='bg-sky-200 p-1 ml-4 content-center items-center border border-sky-500 border rounded'>show Text</button>
      {isVisible &&  <p>This is the text that gets toggled!</p>}
    </div>

}

export default useStateExample;