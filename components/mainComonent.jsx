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
    
return (
  <div className="min-h-screen bg-[#111714] text-white flex flex-col items-center justify-center px-6 py-12">

    <div className="w-full max-w-3xl">

      <div className="text-center mb-10">
        <h1 className="text-5xl font-bold text-lime-400 mb-4">
          Hi, I'm Reter Bot!
        </h1>

        <p className="text-gray-400 text-lg">
          Your personal AI organiser. Turn messy notes into organised tasks.
        </p>
      </div>

      {msg && (
        <p className="text-red-400 text-center mb-4">
          {msg}
        </p>
      )}

      <div className="bg-[#1B241F] border border-gray-700 rounded-2xl p-6 shadow-xl">

        <div className="mb-6">
          <label className="block text-gray-200 font-medium mb-3">
            Paste your notes
          </label>

          <textarea
            name="text"
            onChange={textHandleChange}
            placeholder="Paste your meeting notes, ideas, reminders or project updates here..."
            className="w-full min-h-64 bg-[#111714] border border-gray-700 rounded-xl p-4 text-white placeholder-gray-500 outline-none focus:border-lime-400 focus:ring-1 focus:ring-lime-400 resize-y"
          />
        </div>

        <button
          onClick={isRequestSuccessful ? () => setShowResults(true) : sendSummary}
          className="w-full bg-lime-400 hover:bg-lime-300 text-[#111714] font-bold py-3 rounded-xl transition duration-200"
        >
          {isRequestSuccessful ? "Show Results" : "Organise my notes"}
        </button>

      </div>

      <p className="text-gray-500 text-sm text-center mt-6">
        Powered by Reter Bot AI
      </p>

    </div>
  </div>
)
}

export default  Main