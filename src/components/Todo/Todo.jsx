import { useEffect, useState } from "react";

const Todo = () => {

    const [input, setInput] = useState({
        name: '',
        date: '',
        status: '',
    })
    const [todoList, setTodoList] = useState([]);

    const handleChange = (e) => {
        setInput((prevState) => ({
            ...prevState,
            [e.target.name] : e.target.value
        }))
    }

    const handleFormSubmit = (e) => {
        e.preventDefault();

        //check LS
        const data = localStorage.getItem('todos')

        let oldData = []
        if(data) {
            oldData = JSON.parse(data)
        }

        oldData.push({
            name: input.name,
            date: input.date,
            status: input.status
        })

        localStorage.setItem('todos', JSON.stringify(oldData))

        getAllData()


        setInput({
            name: '',
            date: '',
            status: '',
        })
    }

    const getAllData = () => {
        setTodoList(JSON.parse(localStorage.getItem('todos')))
    }


    const handleTodoPanding = (name) => {
        const updateList = todoList.map((data) => {
            if(data.name == name) {
                return {
                    ...data,
                    status: "panding"
                }

            }else {
                return data;
            }
        })

        setTodoList(updateList)
        localStorage.setItem('todos', JSON.stringify(updateList))
    }

    const handleTodoComplete = (name) => {
        const updateList = todoList.map((data) => {
            if(data.name == name) {
                return {
                    ...data,
                    status: "complete"
                }
            }else {
                return data
            }
        })

        setTodoList(updateList)
        localStorage.setItem('todos', JSON.stringify(updateList))
    }

    const handleTodoTrash = (name) => {
        const updateList = todoList.map((data) => {
            if(data.name == name) {
                return{
                    ...data,
                    status: "trash"
                }
            }else{
                return data
            }
        })

        setTodoList(updateList)
        localStorage.setItem('todos', JSON.stringify(updateList))
    }



    useEffect(() => {
        getAllData()
    }, [])

  return (
    <div className="container">
        <div className="todo">
            <form action="" onSubmit={handleFormSubmit}>
                <input type="text" placeholder='Todo Name' name="name" value={input.name} onChange={(e) => handleChange(e)} />
                <input type="date" name="date" value={input.date} onChange={(e) => handleChange(e)} />
                <select name="status" value={input.status} id="" onChange={(e) => handleChange(e)}>
                    <option value="">-select-</option>
                    <option value="panding">Panding</option>
                    <option value="complete">Complete</option>
                    <option value="trash">Trash</option>
                </select>
                <button type="submit" >Add Todo</button>
            </form>

            <hr style={{margin: "20px 0px"}} />
            <ul>
                {todoList.length > 0 ? todoList.reverse().map((item, index) => {
                    return <li className={item.status} key={index}> {item.name} <div><button onClick={() => handleTodoPanding(item.name)} >Panding</button><button onClick={() => handleTodoComplete(item.name)} >complete</button><button onClick={() => handleTodoTrash(item.name)} >trash</button></div> </li>
                }) : <h2>Todos Not Found</h2>}
                
            </ul>
            
        </div>
    </div>
  )
}

export default Todo