import { useEffect,useState } from "react"

function Main(){
    const backendUrl=import.meta.env.VITE_BACKEND_URL
    const [msg,setMsg]=useState("")
  const [text,setText]=useState("")
  const [isRequestSuccessfull,setIsRequestSuccesful]=useState(false)
    useEffect(()=>{
         async function sendDataToBackend(){
        const response=await fetch(`${backendUrl}`,{
            method:"post",
            headers:{
                "content-type":"application/json"
            },
            body: JSON.stringify({
                message:"hello Backend"
            })
        })
        console.log("message sent")
        const data=await response.json()
        console.log(data)
      
         setMessage(data.message)
           console.log(message)
            return
       }
       sendDataToBackend()
    },[])
  function textHandleChange(event){
    setText(event.target.value)
  }
  async function sendSummary(){
    try {
      const response=await fetch(`${backendUrl}/summarise`,{
        method:"post",
        headers:{
          "content-type":"application/json"
        },
        body:JSON.stringify({   text     })
      })
      const data=await response.json()
      if(data.succuess){
         console.log("this is your summarised text:",data)
      setMessage(data.message)
      }
      return
     
    } catch (error) {
      console.log("eror occured",error)
    }
  }
    return(
        <div>
            <h1>Hi im <span>Reter Bot</span> your AI Organiser</h1>
            <p>Paste anything and i'll summarise it for you</p>
            {message}
            <div>
                <div>
                    <label>Paste you text to summarise</label>
                    <input type="text" name="text" onChange={textHandleChange} />
                </div>
                <button onClick={sendSummary}>Summarise</button>
            </div>
        </div>
    )
}

export default  Main