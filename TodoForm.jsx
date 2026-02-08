import { useState } from "react";

function TodoForm({ addTodo }) {
    const [text, setText] = useState("");

    const submit = (e) => {
        e.preventDefault();
        if (!text.trim()) return;
        addTodo(text);
        setText("");
    };

    return (
        <form onSubmit={submit} className="todo-form">
            <label htmlFor="todo">Todo</label>
            <input
                id="todo"
                name="todo"
                placeholder="Add task..."
                value={text}
                onChange={(e) => setText(e.target.value)}
            />

            <button>Add</button>
        </form>
    );
}

export default TodoForm;
