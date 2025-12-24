import React, { useReducer } from 'react';
import '../../App.css';
const initialState={count:0};
function reducer(state,action){
    switch(action.type){
        case 'increment':
            return {count:state.count+1};
        case 'decrement':
            return {count:state.count-1};
        default:
            break;   
    }

}

function useReducerExample(){
    const [state,dispatch] = useReducer(reducer,initialState);
    return <div className='container'>
    <h1 className='mb-5'>useReducer Example Component</h1>
    <h3 className='mb-5'>Count: {state.count}</h3>
    <button className='btn bg-green-400' onClick={()=> dispatch({type:'increment'})}>Increment</button>
    <button className='btn ml-4 bg-red-400' onClick={()=> dispatch({type:'decrement'})}>Decrement</button>
    </div>


}

export default useReducerExample;

// 1. useReducer is an alternative to useState for managing complex state logic in React components.