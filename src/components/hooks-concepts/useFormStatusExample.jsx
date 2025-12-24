import { useFormStatus } from "react-dom";

function SubmitButton(){
   const{pending}= useFormStatus();
    return <button className="button-style" type='submit'>{pending ? "form submiting..":"submit"}</button>
}


export default function UseFormStatusExample(){

    async function handleSubmit(formData){
        await new Promise((resolve)=> setTimeout(resolve,3000));
        console.log("form submitted",formData)

    }


    return <div className='container border border-black-500 rounded p-4' style={{marginTop:'30px'}}>
    <h2>Use Form Status Example Component</h2>
<form action={handleSubmit}>
    <label htmlFor="" className='mt-3'>Username
                <input type="text" name='username' id='' />
            </label>
            <label htmlFor="">password
                <input type="password" name='password' id='' />
            </label>
            <SubmitButton/>
</form>

    </div>
}
