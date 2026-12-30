
import { useState, useEffect } from "react"

function Results({data}){
    const backendUrl=import.meta.env.VITE_BACKEND_URL
  const [notification,setNotification]=useState("")
  useEffect(() => {
  if (!notification) return;

  const timer = setTimeout(() => {
    setNotification("");
  }, 3000);

  return () => clearTimeout(timer);
}, [notification]);
  
async function saveData(){
  setNotification("")

  try {
    const response = await fetch(`${backendUrl}/save`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        data: data
      })
    })

    const result = await response.json()

    if (!response.ok) {
      throw new Error(result.message || "Failed to save tasks")
    }

    setNotification(result.message)

  } catch (error) {
    console.log("Save error:", error)
    setNotification("Could not save your tasks.")
  }
}
  return(
    <div className="min-h-screen bg-[#F3F7FC] text-slate-800 px-6 py-12">
      {notification && (
  <div className="fixed top-5 right-5 z-50 w-[90%] max-w-sm">
    <div className="flex items-center gap-3 bg-white border border-green-200 shadow-lg rounded-xl p-4">

      <div className="shrink-0 bg-green-100 text-green-600 rounded-full p-2">
        <span className="text-lg font-bold">✓</span>
      </div>

      <p className="text-sm text-slate-700 flex-1">
        {notification}
      </p>

      <button
        onClick={() => setNotification("")}
        className="text-slate-400 hover:text-slate-700 text-xl"
      >
        &times;
      </button>

    </div>
  </div>
)}

      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="mb-10">
          <p className="text-blue-500 font-semibold mb-2">
            RETER BOT / WORKSPACE
          </p>

          <h1 className="text-4xl font-bold text-slate-800 mb-3">
            Your organised workspace
          </h1>

          <p className="text-slate-500">
            Here's a breakdown of your notes and action items.
          </p>
        </div>

        {/* Summary */}
        <div className="bg-white border border-blue-100 rounded-2xl p-6 mb-8 shadow-sm">
          <h2 className="text-xl font-semibold text-blue-600 mb-3">
            AI Summary
          </h2>

          <p className="text-slate-600 leading-relaxed">
            {data.summary}
          </p>
        </div>

        {/* Task heading */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-800">
            Your tasks
          </h2>

          <p className="text-slate-500 text-sm mt-1">
            Action items extracted from your notes.
          </p>
        </div>

        {/* Task cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {data.tasks.map((d, index) => {

            return (
              <div
                key={index}
                className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md hover:border-blue-300 transition duration-200"
              >

                <div className="flex justify-between items-start gap-3 mb-5">
                  <h3 className="text-lg font-semibold text-slate-800">
                    {d.task}
                  </h3>

                  <span className={`shrink-0 text-xs font-semibold px-3 py-1 rounded-full ${
                    d.priority === "high"
                      ? "bg-red-100 text-red-600"
                      : d.priority === "medium"
                      ? "bg-amber-100 text-amber-700"
                      : "bg-blue-100 text-blue-600"
                  }`}>
                    {d.priority || "Low"}
                  </span>
                </div>

                <div className="space-y-3 text-sm text-slate-600">

                  <p>
                    <span className="text-slate-400">Owner:</span>{" "}
                    {d.owner || "No owner assigned"}
                  </p>

                  <p>
                    <span className="text-slate-400">Due date:</span>{" "}
                    {d.dueDate || "No due date"}
                  </p>

                  <p>
                    <span className="text-slate-400">Project:</span>{" "}
                    {d.project || "No project assigned"}
                  </p>

                </div>

                <div className="border-t border-slate-100 mt-5 pt-4">

                  <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                    d.status === "completed"
                      ? "bg-green-100 text-green-700"
                      : "bg-blue-100 text-blue-600"
                  }`}>
                    {d.status || "Pending"}
                  </span>

                </div>

              </div>
            )
          })}

        </div>
      <button
  onClick={saveData}
  className="mt-8 w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-4 rounded-xl shadow-md shadow-blue-200 transition duration-200"
>
  Save Tasks
</button>


      </div>
    </div>
  )
}

export default Results
