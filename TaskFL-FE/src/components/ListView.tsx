import { useState } from "react";
import { Task } from "../App";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Checkbox } from "./ui/checkbox";
import { Input } from "./ui/input";
import { 
  Plus, 
  MoreHorizontal, 
  List, 
  LayoutGrid, 
  Calendar, 
  Table as TableIcon,
  MessageSquare,
  Flag,
  ChevronDown,
  UserCircle
} from "lucide-react";

interface ListViewProps {
  tasks: Task[];
  onUpdateTaskStatus: (taskId: string, newStatus: Task["status"]) => void;
  onAddTask: (status: Task["status"], title: string) => void;
  onToggleView: (view: "board" | "table" | "list" | "gantt") => void;
}

export function ListView({ tasks, onUpdateTaskStatus, onAddTask, onToggleView }: ListViewProps) {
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
  const completeTasks = tasks.filter(t => t.status === "complete");

  const renderTaskRow = (task: Task) => (
    <div 
      key={task.id}
      className="flex items-center gap-3 py-2 px-4 hover:bg-gray-50 group border-b border-gray-100"
    >
      <Checkbox />
      
      <div className="flex-1 min-w-0">
        <span className="text-sm">{task.title}</span>
      </div>
      
      <div className="flex items-center gap-8">
        {/* Assignee */}
        <div className="w-24 flex items-center">
          {task.assignees.length > 0 ? (
            <div className="flex items-center gap-1">
              {task.assignees.map((assignee, idx) => (
                <div 
                  key={idx} 
                  className="w-6 h-6 rounded-full bg-purple-600 flex items-center justify-center text-white text-xs"
                >
                  {assignee === "user1" ? "H" : "T"}
                </div>
              ))}
            </div>
          ) : (
            <UserCircle className="w-6 h-6 text-gray-300" />
          )}
        </div>
        
        {/* Due date */}
        <div className="w-24 text-sm text-gray-500">
          {task.dueDate || "-"}
        </div>
        
        {/* Priority */}
        <div className="w-20">
          {task.priority === "urgent" ? (
            <Badge variant="destructive" className="bg-red-500">
              <Flag className="w-3 h-3 mr-1" />
              Urgent
            </Badge>
          ) : (
            <Flag className="w-4 h-4 text-gray-300" />
          )}
        </div>
        
        {/* Status */}
        <div className="w-32">
          {task.status === "in-progress" && (
            <Badge className="bg-blue-500 hover:bg-blue-600 text-white">
              IN PROGRESS
            </Badge>
          )}
          {task.status === "todo" && (
            <Badge variant="outline" className="border-gray-300">
              TO DO
            </Badge>
          )}
          {task.status === "complete" && (
            <Badge className="bg-green-500 hover:bg-green-600 text-white">
              COMPLETE
            </Badge>
          )}
        </div>
        
        {/* Comments */}
        <div className="w-16 flex items-center gap-1 text-gray-500">
          <MessageSquare className="w-4 h-4" />
          <span className="text-sm">{task.comments || 0}</span>
        </div>
        
        {/* More options */}
        <Button 
          variant="ghost" 
          size="sm" 
          className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100"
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
    color: string
  ) => (
    <div className="mb-6">
      <div className="flex items-center gap-2 mb-2 px-4">
        <ChevronDown className="h-4 w-4 text-gray-500" />
        <div className={`w-2 h-2 rounded-full ${color}`}></div>
        <span className="uppercase text-xs text-gray-600">{title}</span>
        <span className="text-xs text-gray-400">{count}</span>
      </div>
      
      {/* Column Headers */}
      <div className="flex items-center gap-3 py-2 px-4 text-xs text-gray-500 border-y border-gray-200 bg-gray-50">
        <div className="w-6"></div>
        <div className="flex-1">Name</div>
        <div className="flex items-center gap-8">
          <div className="w-24">Assignee</div>
          <div className="w-24">Due date</div>
          <div className="w-20">Priority</div>
          <div className="w-32">Status</div>
          <div className="w-16">Comments</div>
          <div className="w-8"></div>
        </div>
      </div>
      
      {/* Task Rows */}
      <div>
        {tasks.map(task => renderTaskRow(task))}
      </div>
      
      {/* Add Task */}
      {addingTo === status ? (
        <div className="flex items-center gap-2 py-2 px-4">
          <Checkbox disabled />
          <Input
            placeholder="Task name..."
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleAddTask(status);
              if (e.key === "Escape") setAddingTo(null);
            }}
            className="flex-1"
            autoFocus
          />
          <Button size="sm" onClick={() => handleAddTask(status)}>Add</Button>
          <Button size="sm" variant="ghost" onClick={() => setAddingTo(null)}>Cancel</Button>
        </div>
      ) : (
        <Button 
          variant="ghost" 
          className="w-full justify-start text-gray-500 py-2 px-4 h-auto"
          onClick={() => setAddingTo(status)}
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Task
        </Button>
      )}
    </div>
  );

  return (
    <div className="flex-1 overflow-auto bg-gray-50">
      <div className="px-6 py-4 bg-white border-b">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button 
              variant="ghost" 
              size="sm" 
              className="bg-blue-50 text-blue-600"
              onClick={() => onToggleView("list")}
            >
              <List className="h-4 w-4 mr-2" />
              List
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => onToggleView("board")}
            >
              <LayoutGrid className="h-4 w-4 mr-2" />
              Board
            </Button>
            <Button variant="ghost" size="sm">
              <Calendar className="h-4 w-4 mr-2" />
              Calendar
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => onToggleView("gantt")}
            >
              <TableIcon className="h-4 w-4 mr-2" />
              Gantt
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => onToggleView("table")}
            >
              <TableIcon className="h-4 w-4 mr-2" />
              Table
            </Button>
            <Button variant="ghost" size="sm">
              <MoreHorizontal className="h-4 w-4 mr-2" />
              View
            </Button>
          </div>
          
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Add group
            </Button>
            <Button size="sm" className="bg-black text-white hover:bg-gray-800">
              Task
            </Button>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="bg-white rounded-lg border">
          {inProgressTasks.length > 0 && renderSection(
            "IN PROGRESS",
            "in-progress",
            inProgressTasks,
            inProgressTasks.length,
            "bg-blue-500"
          )}
          
          {todoTasks.length > 0 && renderSection(
            "TO DO",
            "todo",
            todoTasks,
            todoTasks.length,
            "bg-gray-400"
          )}
          
          {completeTasks.length > 0 && renderSection(
            "COMPLETE",
            "complete",
            completeTasks,
            completeTasks.length,
            "bg-green-500"
          )}
        </div>
      </div>
    </div>
  );
}