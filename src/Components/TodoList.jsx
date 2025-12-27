import { useEffect, useState } from "react"
import cross from "../assets/cross.svg"
import "../styles/todolist.css"

const TodoList = () => {
    const [todos, setTodos] = useState([]);
    const [inputVal, setInputVal] = useState("");

    useEffect(() => {
        const data = JSON.parse(localStorage.getItem("todos"));
        data && setTodos(data);
    }, []);

    useEffect(() => {
        const data = JSON.stringify(todos);
        localStorage.setItem("todos", data);
    }, [todos]);

    const handleInput = (e) => {
        const input = e.target.value;
        setInputVal(input);
    };
    
    const handleSubmit = () => {
        const todo = {
            value:inputVal,
            id:Date.now()
        };
        if(todo.value.trim()){
            setTodos([...todos, todo]);
        }
        setInputVal("");
    };
    
    const handleDelete = (id) => {
        const filteredTodos = todos.filter(todo => {
            return todo.id === id ? "": todo;
        });

        setTodos(filteredTodos);
    };

    return (
        <div className="main-container">
            <div className="inp-container">
                <input type="text" className="inp-txt" value={inputVal} placeholder="New Todo" onChange={handleInput} />
                <button className="btn-submit" onClick={handleSubmit}>Submit</button>
            </div>
            <div className="todolist-container">{
                    todos && todos.map(todo => {
                    return <div key={todo.id} className="todo-container">
                        <p className="todo">{todo.value}</p>
                        <button className="btn-cross" onClick={() => handleDelete(todo.id)}><img src={cross} alt="cross" /></button>
                    </div>
                })}
            </div>
        </div>
    )
}
export default TodoList