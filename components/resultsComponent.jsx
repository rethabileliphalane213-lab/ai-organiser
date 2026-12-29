function Results({data}){

  return(
    <div>
      <h1>Testing results</h1>
      <p>{data.summary}</p>

      {data.tasks.map(d => {
        return (
          <div>
            <h3>{d.owner ? d.owner : "No owner assigned"}</h3>
            <h3>{d.dueDate ? d.dueDate : "No due date"}</h3>
            <p>Priority: {d.priority ? d.priority : "Low"}</p>
            <p>{d.task}</p>
            <p>Status:{d.status?d.status:"Pending"}</p>
            <p>{d.project?`Project Name:${d.project}`:""}</p>
          </div>
        )
      })}
    </div>
  )
}

export default Results