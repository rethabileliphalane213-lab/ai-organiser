import { useEffect,useState } from "react"
import Results from "./resultsComponent.jsx"
import { RiseLoader } from "react-spinners";
import Tasks from "./tasksComponents.jsx"


function Main(){
    const backendUrl=import.meta.env.VITE_BACKEND_URL
    const [msg, setMsg] = useState("")
const [text, setText] = useState("")
  const[loading,setLoading]=useState(false)
const [isRequestSuccessful, setIsRequestSuccessful] = useState(false)
  const [showResults,setShowResults]=useState(false)
  const [data,setData]=useState({})
  const [taskData,setTaskData]=useState({})
  const [showAllTasks,setShowAllTasks]=useState(false)
   useEffect(() => {
    async function sendDataToBackend() {
        try {
            const response = await fetch(`${backendUrl}/save`, {
                method: "get",
                headers: {
                    "Content-Type": "application/json"
                },
               
            })

            const data = await response.json()
          if (!response.ok) {
  throw new Error("Failed to fetch saved tasks");
            return
}
           setTaskData(data.data)
          setMsg(data.message)
         

        } catch (error) {
            console.log("Backend wake-up failed:", error)
           throw new Error("Failed to fetch saved tasks");
        }
    }

    sendDataToBackend()
}, [])


useEffect(() => {
  if (!msg) return;

  const timer = setTimeout(() => {
    setMsg("");
  }, 3000);

  return () => clearTimeout(timer);
}, [msg]);
  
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
    if(showAllTasks){
      return < Tasks  data={taskData}/>
    }

return (
  <div className="min-h-screen bg-[#F3F7FC] text-slate-800 px-6 py-12">

    {msg && (
  <div className="fixed top-5 right-5 z-50 w-[90%] max-w-sm">
    <div className="flex items-center gap-3 bg-white border border-green-200 shadow-lg rounded-xl p-4">

      <div className="shrink-0 bg-green-100 text-green-600 rounded-full p-2">
        <span className="text-lg font-bold">✓</span>
      </div>

      <p className="text-sm text-slate-700 flex-1">
        {msg}
      </p>

      <button
        onClick={() => setMsg("")}
        className="text-slate-400 hover:text-slate-700 text-xl"
      >
        &times;
      </button>

    </div>
  </div>
)}
 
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
        <button
  onClick={() => setShowAllTasks(true)}
  className="mt-6 inline-flex items-center gap-2 px-5 py-3
  bg-white text-blue-600 border border-blue-200
  rounded-xl font-semibold text-sm
  shadow-sm hover:bg-blue-50 hover:border-blue-400
  hover:shadow-md transition duration-200"
>
  <span>View All Organised Tasks</span>
  <span className="text-lg">→</span>
</button>
      </div>

    {loading ? (
  <div className="flex justify-center py-20">
    {loadingStyle}
  </div>
) : (
    <div className="bg-white border border-blue-100 rounded-2xl p-6 md:p-8 shadow-lg shadow-blue-100/50">

      {isRequestSuccessful?"":<div className="mb-6">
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
    </div>}

    

    <button
      onClick={isRequestSuccessful ? () => setShowResults(true) : sendSummary}
      className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-4 rounded-xl shadow-md shadow-blue-200 transition duration-200"
    >
      {isRequestSuccessful ? "View organised results" : "Organise my notes"}
    </button>

  </div>
)}
      
        

   
      <footer className="text-center mt-10">
        <p className="text-sm text-slate-400">
          Powered by <span className="text-blue-500 font-semibold">Reter Bot AI</span>
        </p>
      </footer>

    </div>
 
)

}

export default  Main