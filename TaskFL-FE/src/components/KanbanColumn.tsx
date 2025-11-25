import { useState } from "react";
import { useDrop } from "react-dnd";
import { Task } from "../App";
import { TaskCard } from "./TaskCard";
import { Button } from "./ui/button";
import { Plus, MoreHorizontal } from "lucide-react";
import { Input } from "./ui/input";

interface KanbanColumnProps {
  title: string;
  status: Task["status"];
  tasks: Task[];
  color: string;
  onUpdateTaskStatus: (taskId: string, newStatus: Task["status"]) => void;
  onAddTask: (status: Task["status"], title: string) => void;
  onDeleteTask: (taskId: string) => void;
}

export function KanbanColumn({ 
  title, 
  status, 
  tasks, 
  color,
  onUpdateTaskStatus, 
  onAddTask, 
  onDeleteTask 
}: KanbanColumnProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState("");

  const [{ isOver }, drop] = useDrop(() => ({
    accept: "TASK",
    drop: (item: { id: string; status: Task["status"] }) => {
      if (item.status !== status) {
        onUpdateTaskStatus(item.id, status);
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  }));

  const handleAddTask = () => {
    if (newTaskTitle.trim()) {
      onAddTask(status, newTaskTitle);
      setNewTaskTitle("");
      setIsAdding(false);
    }
  };

  return (
    <div 
      ref={drop}
      className={`bg-white rounded-lg transition-colors ${
        isOver ? "ring-2 ring-blue-400 bg-blue-50" : ""
      }`}
    >
      <div className="p-4 border-b flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${color}`}></div>
          <span className="uppercase text-sm text-gray-600">{title}</span>
          <span className="text-sm text-gray-400">{tasks.length}</span>
        </div>
        <Button variant="ghost" size="sm">
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </div>
      <div className="p-4 space-y-3 min-h-[200px]">
        {tasks.map(task => (
          <TaskCard 
            key={task.id} 
            task={task} 
            onUpdateStatus={onUpdateTaskStatus}
            onDelete={onDeleteTask}
          />
        ))}
        
        {isAdding ? (
          <div className="space-y-2">
            <Input
              placeholder="Task name..."
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleAddTask();
                if (e.key === "Escape") setIsAdding(false);
              }}
              autoFocus
            />
            <div className="flex gap-2">
              <Button size="sm" onClick={handleAddTask}>Add</Button>
              <Button size="sm" variant="ghost" onClick={() => setIsAdding(false)}>Cancel</Button>
            </div>
          </div>
        ) : (
          <Button 
            variant="ghost" 
            className="w-full justify-start text-gray-500"
            onClick={() => setIsAdding(true)}
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Task
          </Button>
        )}
      </div>
    </div>
  );
}
