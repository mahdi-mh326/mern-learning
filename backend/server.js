const dns = require("dns");

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

require("dotenv").config();

const app = express();


// Middleware
app.use(cors());
app.use(express.json());


// MongoDB Connection
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB Connected");
  })
  .catch((error) => {
    console.log("MongoDB Connection Error:", error.message);
  });


// Task Schema
const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  }
});


// Task Model
const Task = mongoose.model("Task", taskSchema);


// Home Route
app.get("/", (req, res) => {
  res.send("Hello from Backend!");
});


// GET - Get all tasks from MongoDB
app.get("/tasks", async (req, res) => {

  try {

    const tasks = await Task.find();

    res.json(tasks);

  } catch (error) {

    res.status(500).json({
      message: "Failed to get tasks"
    });

  }

});


// POST - Add new task to MongoDB
app.post("/tasks", async (req, res) => {

  try {

    const newTask = await Task.create({
      title: req.body.task
    });

    res.json(newTask);

  } catch (error) {

    res.status(500).json({
      message: "Failed to add task"
    });

  }

});

// DELETE - Delete a task from MongoDB
app.delete("/tasks/:id", async (req, res) => {

  try {

    const deletedTask = await Task.findByIdAndDelete(req.params.id);

    res.json(deletedTask);

  } catch (error) {

    res.status(500).json({
      message: "Failed to delete task"
    });

  }

});

// PUT - Update a task
app.put("/tasks/:id", async (req, res) => {

  try {

    const updatedTask = await Task.findByIdAndUpdate(

      req.params.id,

      {
        title: req.body.task
      },

      {
        new: true
      }

    );

    res.json(updatedTask);
    

  } catch (error) {

    res.status(500).json({
      message: "Failed to update task"
    });

  }

});


// Start Server
app.listen(5000, () => {
  console.log("Server is running on port 5000");
  console.log("This is a demo project made by 'Md. Mahdi Hasan' just for MERN Stack practice");
});