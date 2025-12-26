import { useEffect, useState } from "react";


const Home = () => {
    const [input, setInput] = useState({
        name: '',
        date: '',
        status: ''
    })  

    const [todoList, setTodoList] = useState([]);

    const handleValueChange = (e) => {
        setInput((prevState) => ({
            ...prevState,
            [e.target.name]: e.target.value
        }))
    }

    const handleFormSubmit = (e) => {
        e.preventDefault()

        //check LS
        const data = localStorage.getItem('tasks')

        let oldData = []
        if(data) {
            oldData = JSON.parse(data)
        }
        oldData.push({
            name: input.name,
            date: input.date,
            status: input.status
        })

        localStorage.setItem('tasks', JSON.stringify(oldData))

        getAllData()



        setInput({
            name: '',
            date: '',
            status: '',
        })

    }

    const getAllData = () => {
        setTodoList(JSON.parse(localStorage.getItem('tasks')))
    }

    const pendingTasks = todoList.filter((data) => data.status === "pending")

    const completeTasks = todoList.filter((data) => data.status === 'complete')

    const trashTasks = todoList.filter((data) => data.status === 'trash')



    const handlePendingTask = (name) => {
        const updateList = todoList.map((data) => {
            if(data.name === name) {
                return {
                    ...data,
                    status: "pending"
                }
            }else {
                return data
            }
        })

        setTodoList(updateList)
        localStorage.setItem('tasks', JSON.stringify(updateList))
    }
    const handleCompleteTask = (name) => {
        const updateList = todoList.map((data) => {
            if(data.name === name) {
                return {
                    ...data,
                    status: "complete"
                }
            }else {
                return data
            }
        })

        setTodoList(updateList)
        localStorage.setItem('tasks', JSON.stringify(updateList))
    }
    const handleTrashTask = (name) => {
        const updateList = todoList.map((data) => {
            if(data.name === name) {
                return {
                    ...data,
                    status: "trash"
                }
            }else {
                return data
            }
        })

        setTodoList(updateList)
        localStorage.setItem('tasks', JSON.stringify(updateList))
    }


    useEffect(() => {
        getAllData()
    }, [])

  return (
    <>
        <div className="task_area">
            <div className="container">
                <div className="task_form">
                    <h2>Add  New Task</h2>
                    <div className="input_field">
                        <form action="" onSubmit={handleFormSubmit}>
                            <input type="text" placeholder="Task Name..." name="name" value={input.name} onChange={(e) => handleValueChange(e)}/>
                            <input type="date" placeholder="Pick a date" name="date" value={input.date} onChange={(e) => handleValueChange(e)} />
                            <select name="status" id="" value={input.status} onChange={(e) => handleValueChange(e)}>
                                <option value="">--Status--</option>
                                <option value="pending">Pending</option>
                                <option value="complete">Complete</option>
                                <option value="trash">Trash</option>
                            </select>
                            <button type="submit" >Add Task</button>
                        </form>
                    </div>
                </div>
                <div className="card">
                    <div className="card_item">
                        <div className="pending_top">
                            <h2>Pending</h2>
                            <span>5</span>
                        </div>
                        <div className="pending_bottom">

                            {pendingTasks.map((item, index) => {
                                return <div key={index} className="list">
                                            <div className="status">
                                                <button onClick={() => handlePendingTask(item.name)}>pending</button> <button onClick={() => handleCompleteTask(item.name)}>Complete</button> <button onClick={() => handleTrashTask(item.name)}>Trash</button> 
                                            </div>
                                            <p> {item.name} </p>
                                            <span> {item.date} </span>
                                        </div>
                            })}
                            
                           

                        </div>
                    </div>

                    <div className="card_item">
                        <div className="pending_top">
                            <h2>Complete</h2>
                            <span>5</span>
                        </div>
                        <div className="pending_bottom">

                            {completeTasks.map((item, index) => {
                                return <div key={index} className="list">
                                            <div className="status">
                                                <button onClick={() => handlePendingTask(item.name)}>pending</button> <button onClick={() => handleCompleteTask(item.name)}>Complete</button> <button onClick={() => handleTrashTask(item.name)}>Trash</button> 
                                            </div>
                                            <p> {item.name} </p>
                                            <span> {item.date} </span>
                                        </div>
                            })}
                            
                           

                        </div>
                    </div>


                    <div className="card_item">
                        <div className="pending_top">
                            <h2>Trash</h2>
                            <span>5</span>
                        </div>
                        <div className="pending_bottom">

                            {trashTasks.map((item, index) => {
                                return <div key={index} className="list">
                                            <div className="status">
                                                <button onClick={() => handlePendingTask(item.name)}>pending</button> <button onClick={() => handleCompleteTask(item.name)}>Complete</button> <button onClick={() => handleTrashTask(item.name)}>Trash</button> 
                                            </div>
                                            <p> {item.name} </p>
                                            <span> {item.date} </span>
                                        </div>
                            })}
                            
                           

                        </div>
                    </div>


                </div>
            </div>
        </div>
    </>
  )
}

export default Home