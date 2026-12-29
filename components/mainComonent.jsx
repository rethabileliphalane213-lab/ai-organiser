import { useEffect,useState } from "react"
import Results from "./resultsComponent.jsx"
import { RiseLoader } from "react-spinners";

function Main(){
    const backendUrl=import.meta.env.VITE_BACKEND_URL
    const [msg, setMsg] = useState("")
const [text, setText] = useState("")
  const[loading,setLoading]=useState(false)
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
  if(!text.trim()){
    setMsg("Cannot organise empty text")
    return
  }
  setLoading(true)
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
    }finally{
      setLoading(false)
    }
}

  const loadingStyle = 
    <RiseLoader
        color="#22d3ee"
        loading={loading}
        size={8}
        aria-label="Loading Spinner"
    />
if(showResults){
  return <Results data={data} />
}
    

return (
  <div className="min-h-screen bg-[#F3F7FC] text-slate-800 px-6 py-12">

    <div className="max-w-4xl mx-auto">

 
      <header className="flex items-center justify-between mb-20">
        <h2 className="text-2xl font-bold text-blue-600">
          Reter Bot
        </h2>

        <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-medium">
          AI Organiser
        </span>
      </header>

      <div className="text-center mb-12">

        <div className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold mb-5">
          Your notes, organised.
        </div>

        <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-5">
          Hi, I'm <span className="text-blue-500">Reter Bot!</span>
        </h1>

        <p className="text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed">
          Turn your messy notes into clear summaries and actionable tasks.
          Let AI handle the organisation so you can focus on getting things done.
        </p>

      </div>

    {loading ? (
  <div className="flex justify-center py-20">
    {loadingStyle}
  </div>
) : (
  <div className="bg-white border border-blue-100 rounded-2xl p-6 md:p-8 shadow-lg shadow-blue-100/50">

    <div className="mb-6">
      <div className="flex items-center justify-between mb-3">
        <label className="font-semibold text-slate-700">
          Your notes
        </label>

        <span className="text-xs text-slate-400">
          Paste your text below
        </span>
      </div>

      <textarea
        name="text"
        value={text}
        onChange={textHandleChange}
        placeholder="Paste your meeting notes, ideas, reminders or project updates here..."
        className="w-full min-h-72 bg-[#F8FAFD] border border-slate-200 rounded-xl p-5 text-slate-700 placeholder-slate-400 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 resize-y transition duration-200"
      />
    </div>

    {msg && (
      <p className="text-red-500 text-sm mb-4">
        {msg}
      </p>
    )}

    <button
      onClick={isRequestSuccessful ? () => setShowResults(true) : sendSummary}
      className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-4 rounded-xl shadow-md shadow-blue-200 transition duration-200"
    >
      {isRequestSuccessful ? "View organised results" : "Organise my notes"}
    </button>

  </div>
)}
      
        {msg && (
          <p className="text-red-500 text-sm mb-4">
            {msg}
          </p>
        )}

     
        <button
          onClick={isRequestSuccessful ? () => setShowResults(true) : sendSummary}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-4 rounded-xl shadow-md shadow-blue-200 transition duration-200"
        >
          {isRequestSuccessful ? "View organised results" : "Organise my notes"}
        </button>

      </div>

   
      <footer className="text-center mt-10">
        <p className="text-sm text-slate-400">
          Powered by <span className="text-blue-500 font-semibold">Reter Bot AI</span>
        </p>
      </footer>

    </div>
  </div>
)

}

export default  Main