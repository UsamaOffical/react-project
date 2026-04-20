import { useEffect, useState } from "react";
import TodoForm from "./component/TodoForm";
import TodoItem from "./component/TodoItem";
import { useSelector } from "react-redux";

const App = () => {

  const todos = useSelector((store) => store.todos)

  return (
    
      <div className="bg-[#172842] min-h-screen py-8">
        <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
          <h1 className="text-2xl font-bold text-center mb-8 mt-2">
            Manage Your Todos
          </h1>
          <div className="mb-4">
            {/* Todo form goes here */}
            <TodoForm />
          </div>
          <div className="flex flex-wrap gap-y-3">
            {/*Loop and Add TodoItem here */}
            {todos && todos.length > 0 ? (
              todos.map((todo) => (
                <div key={todo.id} className="w-full">
                  <TodoItem todo={todo} />
                </div>
              ))
            ) : (
              <p className="text-white text-lg font-semibold mt-4 text-center w-full">
                Your TODO is empty
              </p>
            )}
          </div>
        </div>
      </div>
    
  );
};

export default App;
