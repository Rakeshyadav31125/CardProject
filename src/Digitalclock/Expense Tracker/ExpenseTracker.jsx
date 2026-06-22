import {  useState } from "react";

// Added an extra '../' to go all the way back to the src folder
function ExpenseTracker(){
    const [Expense,setExpense] = useState([])
    const [Task,setTask]= useState("")
   
    function handleSubmit(){
        setExpense([...Expense,Task])
        console.log(Expense)
        //console.log("Captain I received new task")
        
        setTask("")

    }
    return(
        <div className="container col-lg-5">
            <div className="card card-body">
                    <h1 className="text-center">Expense Form</h1>
                     
                    <div className="p-2 border-dark border rounded-1">
                        <h3>List of Tasks : </h3>
                        <ul>
                            <li>Dummy Task</li>
                            {
                                Expense.map((Expense,index)=>(
                                    <li key={index}>{Expense}</li>
                                ))
                            }
                        </ul>

                    </div>
                    <br />
                    <input onChange={(e)=>{setTask(e.target.value)}} type="text" value={Task} className="form-control mb-4" />
                    <button onClick={handleSubmit} className="btn btn-success">Add Task</button>
            </div>
        </div>
    )
}

export default ExpenseTracker;