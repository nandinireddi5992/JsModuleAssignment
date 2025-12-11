import { displayTodos } from "./displayTodos.js";

const isLoggedIn = localStorage.getItem("isLoggedIn");

if (!isLoggedIn) {
    alert("Please login first.");
    window.location.href = "login.html";
}

async function fetchTodos() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/todos");
        const data = await response.json();
        displayTodos(data.slice(0, 20)); // display first 20 todos
    } catch (err) {
        console.error("Error fetching todos:", err);
    }
}

fetchTodos();
