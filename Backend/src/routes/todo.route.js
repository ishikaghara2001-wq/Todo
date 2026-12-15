import { Router } from "express";
import {
  addTodo,
  deleteTodo,
  getAllTodos,
  updateTodo,
} from "../controllers/todo.controller.js";

const router = Router();

router.route("/add-todo").post(addTodo);
router.route("/get-all-todos").get(getAllTodos);
router.route("/delete-todo/:todoId").delete(deleteTodo);
router.route("/update-todo/:todoId").put(updateTodo);

export default router;