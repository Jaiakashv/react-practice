import { useCallback, useEffect, useState } from "react"

export default function useCallbackExample(){

    const [productsId,setProductsId]=useState();
    const [price,setPrice]=useState(100);
    const [ discountPrice, setDiscountPrice]= useState(100)
    const [note , setNote]=useState("");

    useEffect(()=>{
        const basePrice ={
            1:100,
            2:200,
            3:300
        }
        setPrice(basePrice[productsId])
    },[productsId])

const calculateDiscount= useCallback(()=>{
    console.log("calculating discountPrice.");
    let discount = 0;
    if(productsId===1){
        discount =0.1;
    }
    else if (productsId===2){
        discount=0.15;
    }
     else if (productsId===3){
        discount=0.2;
    }
    setDiscountPrice(price-(price * discount ));
},[productsId])
useEffect(()=>{
    calculateDiscount();
},[calculateDiscount])




return <div className='container mb-6 border border-black-500 border rounded p-4' style={{marginTop:'30px'}}>
    <h1>this is example for use call back</h1>
    <h2>Product Id: {productsId}</h2>
    <h2>Original Price: {price}</h2>
    <h2>Discounted Price:{discountPrice}</h2>
<div>
    <button onClick={()=>{setProductsId(1)}} className="button-style ml-2">product 1 </button>
    <button onClick={()=>{setProductsId(2)}} className="button-style ml-2">product 2</button>
    <button onClick={()=>{setProductsId(3)}} className="button-style ml-2">product 3</button>
</div>

<div style={{marginTop:'1rem'}}>
    <h4>Not wont trigger calculation</h4>
    <input type="text"
    value={note}
    onChange={(e)=>setNote(e.target.value)}
    placeholder="type your note here"
    />
    <p>Current note: {note}</p>
</div>

</div>
}