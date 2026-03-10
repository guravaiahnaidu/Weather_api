import axios from 'axios'
import { useState } from "react"

let App=()=>{
  let[place,setPlace]=useState("")
  let[data,setData]=useState({})
  let[msg,setMsg]=useState("")

  let fun=()=>{
    axios.get(`http://api.weatherapi.com/v1/current.json?key=38502fb4aaa84ac69fb63836261003&q=${place}&aqi=no`).then((res)=>{
      setData(res.data)
      setMsg("")
    }).catch((err)=>{
      setMsg("Check Location Name")
      setData({})
    })
  }
  return(<div>
    <h2 style={{"color":"red"}}>{msg}</h2>
    <input type="text" placeholder="Enter Place" onChange={(e)=>setPlace(e.target.value)} value={place}/>
    <button onClick={fun}>Get Temp Det....</button> 
    {
      data.location!=undefined&&<div>
        <p>Place:{data.location.name}</p>
        <p>Region:{data.location.region}</p>
        <p>Country:{data.location.country}</p>
        <p>Temp:{data.current.temp_c}</p>
        <p>Condition:{data.current.condition.text}</p>
        <img src={data.current.condition.icon}/>
      </div>
    }
  </div>)
}
export default App