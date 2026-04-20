import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "./slices/todoSLice" 

export const store = configureStore({
    reducer : todoReducer
})

store.subscribe(() => {
  try {
    const state = store.getState()
    localStorage.setItem("todos", JSON.stringify(state.todos));
  } catch (error) {
    console.log("Error saving to localStorage", error);
  }
});