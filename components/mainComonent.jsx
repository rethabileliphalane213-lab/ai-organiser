import { useEffect,useState } from "react"
import Results from "./resultsComponent.jsx"

function Main(){
    const backendUrl=import.meta.env.VITE_BACKEND_URL
    const [msg, setMsg] = useState("")
const [text, setText] = useState("")
const [isRequestSuccessful, setIsRequestSuccessful] = useState(false)
  const [showResults,setShowResults]=useState(false)
  const [data,setData]=useState({})
   useEffect(() => {
    async function sendDataToBackend() {
        try {
            const response = await fetch(`${backendUrl}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    message: "hello Backend"
                })
            })

            const data = await response.json()
            console.log("Backend wake-up response:", data)

        } catch (error) {
            console.log("Backend wake-up failed:", error)
        }
    }

    sendDataToBackend()
}, [])
  function textHandleChange(event){
    setText(event.target.value)
  }
  
async function sendSummary() {
    try {
        const response = await fetch(`${backendUrl}/summarise`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ text })
        })

        const data = await response.json()

        if (!response.ok) {
            throw new Error(data.error || "Request failed")
        }

        console.log("This is your summarised text:", data)

        setData(data.message)
        setIsRequestSuccessful(true)

    } catch (error) {
        console.log("Error occurred:", error)
        setIsRequestSuccessful(false)
        setMsg("Something went wrong while summarising your notes.")
    }
}
if(showResults){
  return <Results data={data} />
}
    return(
        <div>
            <h1 className="text-4xl font-bold text-lime-400">
  Hi, I'm Reter Bot!
</h1>
            <p>Paste anything and i'll summarise it for you</p>
            {msg}
            <div>
                <div>
                    <label>Paste you text to summarise</label>
                    <input type="text" name="text" onChange={textHandleChange} />
                </div>
               <button onClick={isRequestSuccessful ? () => setShowResults(true) : sendSummary}>
    {isRequestSuccessful ? "Show Results" : "Summarise"}
</button>
            </div>
        </div>
    )
}

export default  Main