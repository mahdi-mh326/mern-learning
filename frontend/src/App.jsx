import { useEffect, useState } from "react";

function App() {

  const [task, setTask] = useState("");

  const [tasks, setTasks] = useState([]);


  // Get all tasks
  useEffect(() => {

    fetch("http://localhost:5000/tasks")

      .then((response) => response.json())

      .then((data) => {

        setTasks(data);

      });

  }, []);


  // Add task
  function addTask() {

    if (task === "") {
      return;
    }

    fetch("http://localhost:5000/tasks", {

      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        task: task
      })

    })

      .then((response) => response.json())

      .then((newTask) => {

        setTasks([...tasks, newTask]);

        setTask("");

      });

  }


  // Edit task
  function editTask(id, oldTitle) {

    const newTitle = prompt(
      "Edit your task:",
      oldTitle
    );


    if (newTitle === null || newTitle === "") {
      return;
    }


    fetch(`http://localhost:5000/tasks/${id}`, {

      method: "PUT",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        task: newTitle
      })

    })

      .then((response) => response.json())

      .then((updatedTask) => {

        const updatedTasks = tasks.map((item) => {

          if (item._id === id) {

            return updatedTask;

          }

          return item;

        });


        setTasks(updatedTasks);

      });

  }


  // Delete task
  function deleteTask(id) {

    fetch(`http://localhost:5000/tasks/${id}`, {

      method: "DELETE"

    })

      .then((response) => response.json())

      .then(() => {

        const remainingTasks = tasks.filter((item) => {

          return item._id !== id;

        });

        setTasks(remainingTasks);

      });

  }


  return (

    <div>

      <h1>My Task App</h1>


      <input

        type="text"

        placeholder="Enter a task"

        value={task}

        onChange={(event) => {

          setTask(event.target.value);

        }}

      />


      <button onClick={addTask}>

        Add Task

      </button>


      <h2>My Tasks</h2>


      {tasks.map((item) => (

        <div key={item._id}>

          <span>

            {item.title}

          </span>

          {" "}

          <button
            onClick={() =>
              editTask(item._id, item.title)
            }
          >

            Edit

          </button>

          {" "}

          <button
            onClick={() =>
              deleteTask(item._id)
            }
          >

            Delete

          </button>

        </div>

      ))}


    </div>

  );

}

export default App;