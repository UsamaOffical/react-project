import { createContext, useContext } from "react";

export const TodoContext = createContext({
    todos: [],
    addTodo: () => {},
    deleteTodo: () => {},
    updateTodo: () => {},
    toggleComplete: () => {}
})

export const TodoProvider = TodoContext.Provider

const useTodo = () => {
    return useContext(TodoContext)
}

export default useTodo