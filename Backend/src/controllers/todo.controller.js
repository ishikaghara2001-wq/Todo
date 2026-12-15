import Todo from "../models/todo.model.js";

const addTodo = async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({
        message: "Sorry, this field is required",
      });
    }
    const existingTodo = await Todo.findOne({ title });
    if (existingTodo) {
      return res.status(409).json({
        message: "Sorry, a todo with this title already exists",
      });
    }
    const newTodo = await Todo.create({ title, content });

    return res.status(201).json({
      message: "Congrats! Your todo has been successfully created",
      data: newTodo,
    });
  } catch (error) {
    console.error("Error while creating todo:", error);
    return res.status(500).json({
      message: "Sorry, something went wrong while creating todo",
    });
  }
};

const getAllTodos = async (req, res) => {
  const todos = await Todo.find();
  return res
    .status(200)
    .json({ data: todos, message: "All todos fetched successfully" });
};

const deleteTodo = async (req, res) => {
  const { todoId } = req.params;

  if (!todoId) {
    return res.status(400).json({
      message: "Sorry, todo not found",
    });
  }

  const deletedTodo = await Todo.findByIdAndDelete(todoId);

  return res.status(200).json({
    message: "Todo Deleted successfully",
    deletedTodo,
  });
};

const updateTodo = async (req, res) => {
  const { todoId } = req.params;
  const { title, content } = req.body;

  if (!todoId) {
    return res.status(400).json({
      message: "Sorry, todo not found",
    });
  }

  const updatedTodo = await Todo.findByIdAndUpdate(
    todoId,
    { title, content },
    { new: true }
  );

  return res.status(200).json({
    message: "Todo Updated successfully",
    updatedTodo,
  });
};

export { addTodo, deleteTodo, updateTodo, getAllTodos };