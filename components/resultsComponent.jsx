
function Results({data}){

  return(
    <div className="min-h-screen bg-[#111714] text-white px-6 py-12">

      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-lime-400 mb-3">
            Your organised workspace
          </h1>
          <p className="text-gray-400">
            Here's a breakdown of your notes and action items.
          </p>
        </div>

        {/* Summary */}
        <div className="bg-[#1B241F] border border-gray-700 rounded-2xl p-6 mb-8">
          <h2 className="text-xl font-semibold text-lime-400 mb-3">
            AI Summary
          </h2>
          <p className="text-gray-300 leading-relaxed">
            {data.summary}
          </p>
        </div>

        {/* Task heading */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold">Your tasks</h2>
          <p className="text-gray-400 text-sm mt-1">
            Action items extracted from your notes.
          </p>
        </div>

        {/* Task cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {data.tasks.map((d, index) => {

            return (
              <div
                key={index}
                className="bg-[#1B241F] border border-gray-700 rounded-xl p-6 hover:border-lime-400 transition duration-200"
              >

                <div className="flex justify-between items-start gap-3 mb-5">
                  <h3 className="text-lg font-semibold">
                    {d.task}
                  </h3>

                  <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                    d.priority === "high"
                      ? "bg-red-500/20 text-red-400"
                      : d.priority === "medium"
                      ? "bg-yellow-500/20 text-yellow-400"
                      : "bg-green-500/20 text-green-400"
                  }`}>
                    {d.priority || "Low"}
                  </span>
                </div>

                <div className="space-y-3 text-sm text-gray-300">

                  <p>
                    <span className="text-gray-500">Owner:</span>{" "}
                    {d.owner || "No owner assigned"}
                  </p>

                  <p>
                    <span className="text-gray-500">Due date:</span>{" "}
                    {d.dueDate || "No due date"}
                  </p>

                  <p>
                    <span className="text-gray-500">Project:</span>{" "}
                    {d.project || "No project assigned"}
                  </p>

                </div>

                <div className="border-t border-gray-700 mt-5 pt-4">
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                    d.status === "completed"
                      ? "bg-green-500/20 text-green-400"
                      : "bg-orange-500/20 text-orange-400"
                  }`}>
                    {d.status || "Pending"}
                  </span>
                </div>

              </div>
            )
          })}

        </div>

      </div>
    </div>
  )
}

export default Results
