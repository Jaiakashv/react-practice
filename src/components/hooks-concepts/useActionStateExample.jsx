import React from 'react';
import { useActionState } from 'react';


export default function useActionStateExample() {
    async function submitForm(previousState,formdata){
        await new Promise((res,rej)=> setTimeout(res,5000))
            if (formdata.get('username') === 'ak' && formdata.get('password') === '1234'){
                if(previousState==="Login Successful"){
                    return "You are already logged in";
                }
                return "Login Successful";
        }
        return "Login Failed";
    }
    const [state, submitFormAction, isPending] = useActionState(submitForm,"loginForm fill it")
    return <div className='container mb-6 border border-black-500 border rounded p-4 '>
        <h1>useActionState Example Component</h1>
        <form action={submitFormAction}  className='flex flex-col gap-4 '>
            <label htmlFor="" className='mt-3'>Username
                <input type="text" name='username' id='' />
            </label>
            <label htmlFor="">password
                <input type="password" name='password' id='' />
            </label>
            <button type='Submit' className="button-style w-30">Login</button>
        </form>
        <p>{isPending?"loading.....":state}</p>
    </div>



}