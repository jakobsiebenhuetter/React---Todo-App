import "./Task.css";
import { useState } from "react";
import { motion } from "motion/react";

import TaskItem from "./TaskItem.tsx";
import UpdateTaskItem from "./UpdateTask.tsx";
import { TTask} from "@/types.ts";

interface ITaskProps {
  task: TTask;
}

export default function Task({task}: ITaskProps) {
  // Bearbeiten-Modus ist reiner UI-Zustand und lebt deshalb hier, nicht im Task
  const [editing, setEditing] = useState(false);
  let item = <TaskItem  task={task} onEdit={() => setEditing(true)}></TaskItem>

  if (editing) {
    item = <UpdateTaskItem task={task} onClose={() => setEditing(false)}></UpdateTaskItem>
  }

  return (
    <motion.li
      className="task"
      layout
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
    >
      {item}
    </motion.li>
  );
}
