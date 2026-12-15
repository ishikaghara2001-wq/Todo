import { Schema, model } from "mongoose";

const todoSchema = new Schema({
  title: {
    type: String,
    require: [true, "This field is required"],
    unique: true,
  },
  content: {
    type: String,
    require: [true, "This field is required"],
  },
});

const Todo = new model("Todo", todoSchema);

export default Todo;