import { useState } from "react";
import { Task } from "../App";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { 
  Plus, 
  MoreHorizontal,
  Settings,
  Search,
  Bell,
  LayoutGrid,
  List,
  ChevronDown,
  MessageSquare,
  Paperclip,
  Calendar as CalendarIcon,
  Smile,
} from "lucide-react";
import { useDrag, useDrop } from "react-dnd";

interface PersonalListProps {
  tasks: Task[];
  onUpdateTaskStatus: (taskId: string, newStatus: Task["status"]) => void;
  onAddTask: (status: Task["status"], title: string) => void;
  onDeleteTask: (taskId: string) => void;
}

interface TaskCardProps {
  task: Task;
  onUpdateStatus: (taskId: string, newStatus: Task["status"]) => void;
  onDelete: (taskId: string) => void;
}

function TaskCard({ task, onUpdateStatus, onDelete }: TaskCardProps) {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: "TASK",
    item: { id: task.id },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  return (
    <div
      ref={drag}
      className={`bg-white rounded border border-gray-200 p-3 mb-2 cursor-move hover:border-gray-300 ${
        isDragging ? "opacity-50" : ""
      }`}
    >
      <div className="flex items-start justify-between mb-2">
        <span className="text-sm flex-1">{task.title}</span>
      </div>
      
      <div className="flex items-center gap-2 text-gray-400">
        <button className="hover:text-gray-600">
          <MessageSquare className="w-3.5 h-3.5" />
        </button>
        <button className="hover:text-gray-600">
          <Paperclip className="w-3.5 h-3.5" />
        </button>
        <button className="hover:text-gray-600">
          <CalendarIcon className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

interface ColumnProps {
  title: string;
  status: Task["status"];
  tasks: Task[];
  color: string;
  count: number;
  onUpdateTaskStatus: (taskId: string, newStatus: Task["status"]) => void;
  onAddTask: (status: Task["status"], title: string) => void;
  onDeleteTask: (taskId: string) => void;
}

function Column({ title, status, tasks, color, count, onUpdateTaskStatus, onAddTask, onDeleteTask }: ColumnProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState("");

  const [{ isOver }, drop] = useDrop(() => ({
    accept: "TASK",
    drop: (item: { id: string }) => {
      onUpdateTaskStatus(item.id, status);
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
    <div className="flex-1 min-w-[280px]">
      <div className={`${color} text-white px-3 py-2 rounded-t flex items-center justify-between`}>
        <div className="flex items-center gap-2">
          <span className="text-xs uppercase tracking-wide">{title}</span>
          <Badge variant="secondary" className="bg-white/20 text-white border-0 h-5 px-1.5 text-xs">
            {count}
          </Badge>
        </div>
        <Button variant="ghost" size="sm" className="h-6 w-6 p-0 text-white hover:bg-white/20">
          <Plus className="h-4 w-4" />
        </Button>
      </div>
      
      <div
        ref={drop}
        className={`bg-gray-50 p-3 rounded-b min-h-[400px] ${
          isOver ? "bg-blue-50" : ""
        }`}
      >
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onUpdateStatus={onUpdateTaskStatus}
            onDelete={onDeleteTask}
          />
        ))}
        
        {isAdding ? (
          <div className="bg-white rounded border border-gray-200 p-3 mb-2">
            <Input
              placeholder="Task name..."
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleAddTask();
                if (e.key === "Escape") {
                  setIsAdding(false);
                  setNewTaskTitle("");
                }
              }}
              className="mb-2 h-8 text-sm"
              autoFocus
            />
            <div className="flex items-center gap-2">
              <Button size="sm" onClick={handleAddTask} className="h-7 text-xs">
                Add Task
              </Button>
              <Button 
                size="sm" 
                variant="ghost" 
                onClick={() => {
                  setIsAdding(false);
                  setNewTaskTitle("");
                }}
                className="h-7 text-xs"
              >
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <Button
            variant="ghost"
            className="w-full justify-start text-gray-500 hover:bg-white h-8"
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

export function PersonalList({ tasks, onUpdateTaskStatus, onAddTask, onDeleteTask }: PersonalListProps) {
  const todoTasks = tasks.filter(t => t.status === "todo");
  const inProgressTasks = tasks.filter(t => t.status === "in-progress");
  const completeTasks = tasks.filter(t => t.status === "complete");

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-white">
      {/* Header */}
      <div className="px-6 py-3 bg-white border-b flex-shrink-0">
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-500">
            <span className="hover:text-gray-700 cursor-pointer">My Tasks</span>
            <span className="mx-2">/</span>
            <span className="text-gray-900">Personal List</span>
          </div>
          
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
              <Settings className="h-4 w-4 text-gray-500" />
            </Button>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
              <Search className="h-4 w-4 text-gray-500" />
            </Button>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
              <Bell className="h-4 w-4 text-gray-500" />
            </Button>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
              <MoreHorizontal className="h-4 w-4 text-gray-500" />
            </Button>
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="px-6 py-3 bg-white border-b flex-shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="h-7 text-gray-600 bg-gray-100">
              <LayoutGrid className="h-3.5 w-3.5 mr-1.5" />
              Board
            </Button>
            <Button variant="ghost" size="sm" className="h-7 text-gray-600">
              <List className="h-3.5 w-3.5 mr-1.5" />
              List
            </Button>
            <Button variant="ghost" size="sm" className="h-7 text-gray-600">
              <ChevronDown className="h-3.5 w-3.5 mr-1.5" />
              View
            </Button>
          </div>
          
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="h-7 text-gray-600">
              <Smile className="h-3.5 w-3.5 mr-1.5" />
            </Button>
            <Button variant="ghost" size="sm" className="h-7 text-gray-600">
              <Plus className="h-3.5 w-3.5 mr-1.5" />
              Add group
            </Button>
            <Button size="sm" className="bg-black text-white hover:bg-gray-800 h-7 px-3">
              <Plus className="h-3.5 w-3.5 mr-1.5" />
              Task
            </Button>
          </div>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="flex-1 overflow-auto p-6 bg-gray-50">
        <div className="flex gap-4 h-full">
          <Column
            title="TO DO"
            status="todo"
            tasks={todoTasks}
            color="bg-gray-400"
            count={todoTasks.length}
            onUpdateTaskStatus={onUpdateTaskStatus}
            onAddTask={onAddTask}
            onDeleteTask={onDeleteTask}
          />
          
          <Column
            title="IN PROGRESS"
            status="in-progress"
            tasks={inProgressTasks}
            color="bg-purple-500"
            count={inProgressTasks.length}
            onUpdateTaskStatus={onUpdateTaskStatus}
            onAddTask={onAddTask}
            onDeleteTask={onDeleteTask}
          />
          
          <Column
            title="COMPLETE"
            status="complete"
            tasks={completeTasks}
            color="bg-green-500"
            count={completeTasks.length}
            onUpdateTaskStatus={onUpdateTaskStatus}
            onAddTask={onAddTask}
            onDeleteTask={onDeleteTask}
          />
        </div>
      </div>
    </div>
  );
}
