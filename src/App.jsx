import {  useReducer } from "react"


const emptyData = {
  name: " ",
  password:" ",
  email: " ",
  city:" ",
  address:" "
}

const reducer = (data,action)=>{
  return {...data,[action.type]: action.val}
  
}

function App() {

  const [state,dispatch]= useReducer(reducer,emptyData)

  console.log(state)
  return (
    <>
    <h1>use Reducer</h1>
    <input onChange={(evt)=> dispatch({val:evt.target.value,type:"name"})} type="text" placeholder='enter name' />
    <br /><br />
    <input onChange={(evt)=> dispatch({val:evt.target.value,type:"password"})} type="text" placeholder='enter password' />
    <br /><br />
    <input onChange={(evt)=> dispatch({val:evt.target.value,type:"email"})} type="text" placeholder='enter email' />
    <br /><br />
    <input onChange={(evt)=> dispatch({val:evt.target.value,type:"city"})} type="text" placeholder='enter city' />
    <br /><br />
    <input onChange={(evt)=> dispatch({val:evt.target.value,type:"address"})} type="text" placeholder='enter address' />
    <br /><br />

    <ul>
      <li>Name: {state.name}</li>
      <li>Password: {state.password}</li>
      <li>Email: {state.email}</li>
      <li>City: {state.city}</li>
      <li>Address: {state.address}</li>
    </ul>
    <button onClick={()=>console.log(state)}>Add Details</button>
    </>
  )
}

export default App