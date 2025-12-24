import { useEffect, useState} from 'react';

export default function UseFormStatusExample() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    function fetchPosts(){
        setLoading(true);
        fetch(`https://jsonplaceholder.typicode.com/posts`)
        .then((response)=>response.json())
        .then((data)=>{
            setData(data);
            setLoading(false);
        })
        .catch((error)=>{
            setError('Error fetching data',error);
            setLoading(false);
        })

    }

    useEffect(()=>{
        fetchPosts();
    },[])


    if(loading) return <div>Loading...</div>
    if(error) return <div>{error}</div>


    return <div className="container border border-black-500 rounded p-4" style={{marginTop:'30px'}}>
    <h2>UseFormStatus Example Component</h2>
    <h2>Fetched data:</h2>
    <ul>
        {data && data.map((item)=>{
            return <li key={item.id}>
            <h2 className='text-red-600'>{item.title}</h2>
            <p>{item.body}</p>
            </li>
        })}
    </ul>
    </div>
}