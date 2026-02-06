import { useState, useEffect } from "react";
const Body = () => {

    const [todo, setTodo] = useState("");
    const [todos, setTodos] = useState([]);

    const [editIndex, setEditIndex] = useState(null);
    const [editText, setEditText] = useState("");

    const [filter, setFilter] = useState("incomplete");


    const filteredTodos = todos.filter((item) => {
        if (filter === "all") return true;
        if (filter === "completed") return item.completed === true;
        if (filter === "incomplete") return item.completed === false;
        return true; 
    });

    // LOAD todos
    useEffect(() => {
        const savedTodos = localStorage.getItem("todos");
        if (savedTodos) {
            setTodos(JSON.parse(savedTodos));
        }

        const savedFilter = localStorage.getItem("filter");
        if (savedFilter) {
            setFilter(savedFilter);
        }
    }, []);

    // SAVE todos
    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(todos));
    }, [todos]);

    // SAVE filter
    useEffect(() => {
        localStorage.setItem("filter", filter);
    }, [filter]);

    const handleAdd = () => {
        if (!todo.trim()) return;

        setTodos([
            ...todos,
            {
                id: Date.now(),   // 👈 unique id
                text: todo,
                completed: false,
            },
        ]);

        setTodo("");
    };



    const toggleTodo = (id) => {
        const updatedTodos = todos.map((item) =>
            item.id === id
                ? { ...item, completed: !item.completed }
                : item
        );
        setTodos(updatedTodos);
    };


    const handleDelete = (id) => {
        setTodos(todos.filter((item) => item.id !== id));
    };

    const handleEdit = (id) => {
        const todoToEdit = todos.find((t) => t.id === id);
        setEditIndex(id);
        setEditText(todoToEdit.text);
    };

    const handleSaveEdit = (id) => {
        setTodos(
            todos.map((item) =>
                item.id === id ? { ...item, text: editText } : item
            )
        );
        setEditIndex(null);
        setEditText("");
    };

    return (
        <div>
            <div className="main bg-green-200 w-full md:w-auto h-[92.8vh] mx-auto px-4 pt-2">
                <h2 className="text-center text-2xl font-medium mt-1">Create your Todos</h2>

                <div className="todo pt-4 w-fit mx-auto">
                    <input value={todo} onChange={(e) => { setTodo(e.target.value) }} type="text" name="todo" placeholder="Enter your task" className=" border-2 rounded-2xl md:w-[30vw] placeholder-gray-800 pl-3 text-sm h-7 placeholder:text-sm" />
                    <button value={todo} onClick={() => handleAdd(todo)} className="bg-amber-400 rounded-2xl p-1.5 ml-2.5 cursor-pointer text-sm">Save</button>
                </div>
                <div className="line bg-gray-500 h-1 mt-4 w-[50vw] mx-auto"></div>


                <div className="actionButtons flex justify-center gap-6 mt-3">
                    <button
                        onClick={() => setFilter("all")}
                        className={`rounded-xl p-1 w-28 text-sm ${filter === "all" ? "bg-green-500" : "bg-purple-500"
                            }`}
                    >
                        All Tasks
                    </button>

                    <button
                        onClick={() => setFilter("incomplete")}
                        className={`rounded-xl p-1 w-28 text-sm ${filter === "incomplete" ? "bg-green-500" : "bg-purple-500"
                            }`}
                    >
                        Incomplete Tasks
                    </button>

                    <button
                        onClick={() => setFilter("completed")}
                        className={`rounded-xl p-1 w-28 text-sm ${filter === "completed" ? "bg-green-500" : "bg-purple-500"
                            }`}
                    >
                        Completed Tasks
                    </button>
                </div>


                <div className="list mt-5 bg-gray-800 rounded md:w-[50vw] mx-auto overflow-y-auto h-[65vh] md:h-[59vh]">
                    <div className="todoList flex flex-col gap-3 mt-4 ">

                        {filteredTodos.map((item) => (
                            <div
                                key={item.id}
                                className="flex items-center gap-3 bg-gray-200 rounded-lg w-[80vw] md:w-[30vw] mx-auto p-1 text-sm mb-1"
                            >

                                {filter !== "all" && (
                                    <input
                                        type="checkbox"
                                        checked={item.completed}
                                        onChange={() => toggleTodo(item.id)}
                                    />
                                )}


                                {editIndex === item.id ? (
                                    <input
                                        value={editText}
                                        onChange={(e) => setEditText(e.target.value)}
                                        className="border rounded px-2 text-sm flex-1"
                                    />
                                ) : (
                                    <span
                                        className={`flex-1 ${item.completed ? "line-through text-gray-500" : ""
                                            }`}
                                    >
                                        {item.text}
                                    </span>
                                )}

                                <div className="flex gap-2">
                                    {editIndex === item.id ? (
                                        <button
                                            onClick={() => handleSaveEdit(item.id)}
                                            className="text-green-600"
                                        >
                                            Save
                                        </button>
                                    ) : (
                                        <button
                                            onClick={() => handleEdit(item.id)}
                                            className="text-blue-600"
                                        >
                                            Edit
                                        </button>
                                    )}
                                    <button
                                        onClick={() => handleDelete(item.id)}
                                        className="text-red-600"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))}

                    </div>
                </div>
            </div>

        </div >
    )
}

export default Body
