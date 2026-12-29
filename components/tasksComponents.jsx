
function Tasks({data}) {
  return (
    <div className="min-h-screen bg-[#F3F7FC] text-slate-800 px-6 py-12">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-4xl font-bold mb-8">
          All Tasks
        </h1>

        {data.map((da) => (
          <div key={da.id} className="mb-10">

            <div className="bg-white border border-blue-100 rounded-2xl p-6 mb-5 shadow-sm">
              <h2 className="text-xl font-semibold text-blue-600 mb-3">
                AI Summary
              </h2>

              <p className="text-slate-600 leading-relaxed">
                {da.summary}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              {da.actionItems.map((d) => (
                <div
                  key={d.id}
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
              ))}

            </div>
          </div>
        ))}

      </div>
    </div>
  )
}

export default Tasks
