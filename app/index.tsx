/**
 * My To Do List App
 *
 * @format
 */

import React from "react";
import ToFoForm from "./ToDoForm";
import ToDoList from "./ToDoList";

function App() {
	return (
		<main>
			<ToDoList />
			<ToFoForm />
		</main>
	);
}

export default App;
