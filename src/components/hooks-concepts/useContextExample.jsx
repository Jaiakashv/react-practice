import { useState,createContext,useContext } from "react"
const UserContext = createContext(null);
export default function useContextExample() {
    const[user, setUser] = useState({name:"jhon", email:"john@example.com"})
    return <UserContext value={{user,setUser}}> 
    <div className="container border border-black-500 rounded p-4" style={{marginTop:'30px'}}>
    <Dashborad/>
    </div>
    </UserContext>
}

//sharing data without props.  

function Dashborad(){
 const {user ,setUser }= useContext(UserContext);

  return <div>
    <h3>welcome to simple context example</h3>
    <h3>hi {user.name}</h3>
    <Profile/>
    <button className="button-style" onClick={()=>setUser({name:"jane", email:"jane@example.com"})}>Change User</button>
  </div>
}

function Profile(){
    const {user,setUser} = useContext(UserContext);
  return <div>
    <h2>Profile Component</h2>
    <p>Name: {user.name}</p>
    <p>Email: {user.email}</p>
  </div>
}

//we can share data between components without passing props at every level using context API.