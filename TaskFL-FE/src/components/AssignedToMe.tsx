import { useState } from "react";
import { Task } from "../App";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Checkbox } from "./ui/checkbox";
import { Input } from "./ui/input";
import { 
  Plus, 
  Flag,
  Calendar,
  MoreHorizontal,
  Settings,
  Search,
  Bell,
  ChevronDown,
} from "lucide-react";

interface AssignedToMeProps {
  tasks: Task[];
  onUpdateTaskStatus: (taskId: string, newStatus: Task["status"]) => void;
  onAddTask: (status: Task["status"], title: string) => void;
}

export function AssignedToMe({ tasks, onUpdateTaskStatus, onAddTask }: AssignedToMeProps) {
  const [addingTo, setAddingTo] = useState<Task["status"] | null>(null);
  const [newTaskTitle, setNewTaskTitle] = useState("");

  const handleAddTask = (status: Task["status"]) => {
    if (newTaskTitle.trim()) {
      onAddTask(status, newTaskTitle);
      setNewTaskTitle("");
      setAddingTo(null);
    }
  };

  const inProgressTasks = tasks.filter(t => t.status === "in-progress");
  const todoTasks = tasks.filter(t => t.status === "todo");

  const renderTaskRow = (task: Task, showStatusIcon: boolean = false) => (
    <div 
      key={task.id}
      className="flex items-center gap-3 py-2.5 hover:bg-gray-50 group border-b border-gray-100"
    >
      <Checkbox className="ml-4" />
      
      <div className="flex-1 flex items-center gap-2 min-w-0">
        {showStatusIcon && (
          <div className={`w-2 h-2 rounded-full flex-shrink-0 ${
            task.status === "in-progress" 
              ? "bg-blue-500" 
              : task.status === "complete"
              ? "bg-green-500"
              : "bg-gray-400"
          }`}></div>
        )}
        <span className="text-sm">{task.title}</span>
        {task.attachments && task.attachments > 0 && (
          <span className="text-xs text-gray-400">📎</span>
        )}
      </div>
      
      <div className="flex items-center gap-8 mr-4">
        {/* Priority */}
        <div className="w-24 flex items-center gap-1.5">
          {task.priority === "urgent" ? (
            <>
              <Flag className="w-3.5 h-3.5 text-orange-500 fill-orange-500" />
              <span className="text-sm text-gray-700">High</span>
            </>
          ) : (
            <Flag className="w-3.5 h-3.5 text-gray-300" />
          )}
        </div>
        
        {/* Due date */}
        <div className="w-24 text-sm text-red-400">
          {task.dueDate || "-"}
        </div>
        
        {/* More options */}
        <Button 
          variant="ghost" 
          size="sm" 
          className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100"
        >
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );

  const renderSection = (
    title: string, 
    status: Task["status"], 
    tasks: Task[], 
    count: number,
    showBadge: boolean = false
  ) => (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-2 px-4 py-1">
        <div className="flex items-center gap-2">
          <ChevronDown className="h-3.5 w-3.5 text-gray-500" />
          <span className="uppercase text-xs text-gray-600">{title}</span>
          <span className="text-xs text-gray-400">{count}</span>
          {showBadge && (
            <Badge className="bg-blue-500 hover:bg-blue-600 text-white text-xs px-2 py-0 h-5">
              IN PROGRESS
            </Badge>
          )}
        </div>
      </div>
      
      {/* Column Headers */}
      <div className="flex items-center gap-3 py-2 px-4 text-xs text-gray-500 bg-white border-b border-gray-200">
        <div className="w-8"></div>
        <div className="flex-1">Name</div>
        <div className="flex items-center gap-8">
          <div className="w-24">Priority</div>
          <div className="w-24">Due date</div>
          <div className="w-6"></div>
        </div>
      </div>
      
      {/* Task Rows */}
      <div className="bg-white">
        {tasks.map(task => renderTaskRow(task))}
      </div>
      
      {/* Add Task */}
      {addingTo === status ? (
        <div className="flex items-center gap-2 py-2 px-4 bg-white">
          <Checkbox disabled className="ml-4" />
          <Input
            placeholder="Task name..."
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleAddTask(status);
              if (e.key === "Escape") setAddingTo(null);
            }}
            className="flex-1 h-8"
            autoFocus
          />
          <Button size="sm" onClick={() => handleAddTask(status)}>Add</Button>
          <Button size="sm" variant="ghost" onClick={() => setAddingTo(null)}>Cancel</Button>
        </div>
      ) : (
        <Button 
          variant="ghost" 
          className="w-full justify-start text-gray-400 py-2 px-4 h-auto bg-white hover:bg-gray-50"
          onClick={() => setAddingTo(status)}
        >
          <Plus className="h-4 w-4 ml-4 mr-2" />
          Add Task
        </Button>
      )}
    </div>
  );

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-gray-50">
      {/* Header */}
      <div className="px-6 py-3 bg-white border-b flex-shrink-0">
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-500">
            <span className="hover:text-gray-700 cursor-pointer">My Tasks</span>
            <span className="mx-2">/</span>
            <span className="text-gray-900">Assigned to me</span>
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

      {/* Action Bar */}
      <div className="px-6 py-2 bg-white border-b flex-shrink-0">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" className="h-7 text-gray-600 hover:text-gray-900">
            <Settings className="h-3.5 w-3.5 mr-1.5" />
            Customize
          </Button>
          <Button variant="ghost" size="sm" className="h-7 text-gray-600 hover:text-gray-900">
            Hide
          </Button>
          <Button variant="ghost" size="sm" className="h-7 text-gray-600 hover:text-gray-900">
            Group by
          </Button>
          <Button variant="ghost" size="sm" className="h-7 text-gray-600 hover:text-gray-900">
            Subtasks
          </Button>
        </div>
      </div>

      {/* Task List */}
      <div className="flex-1 overflow-auto p-6">
        <div className="max-w-5xl">
          {inProgressTasks.length > 0 && renderSection(
            "IN PROGRESS",
            "in-progress",
            inProgressTasks,
            inProgressTasks.length,
            true
          )}
          
          {todoTasks.length > 0 && renderSection(
            "TO DO",
            "todo",
            todoTasks,
            todoTasks.length,
            false
          )}
        </div>
      </div>
    </div>
  );
}
