import { Task } from "../App";
import { KanbanColumn } from "./KanbanColumn";
import { Button } from "./ui/button";
import { Plus, MoreHorizontal, List, LayoutGrid, Calendar, Table, BarChart3 } from "lucide-react";

interface KanbanBoardProps {
  tasks: Task[];
  onUpdateTaskStatus: (taskId: string, newStatus: Task["status"]) => void;
  onAddTask: (status: Task["status"], title: string) => void;
  onDeleteTask: (taskId: string) => void;
  onToggleView: (view: "board" | "table" | "list" | "gantt") => void;
}

export function KanbanBoard({ tasks, onUpdateTaskStatus, onAddTask, onDeleteTask, onToggleView }: KanbanBoardProps) {
  const todoTasks = tasks.filter(t => t.status === "todo");
  const inProgressTasks = tasks.filter(t => t.status === "in-progress");
  const completeTasks = tasks.filter(t => t.status === "complete");

  return (
    <div className="flex-1 overflow-auto bg-gray-50">
      <div className="px-6 py-4 bg-white border-b">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => onToggleView("list")}
            >
              <List className="h-4 w-4 mr-2" />
              List
            </Button>
            <Button variant="ghost" size="sm" className="bg-blue-50 text-blue-600">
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
              <Table className="h-4 w-4 mr-2" />
              Gantt
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => onToggleView("table")}
            >
              <Table className="h-4 w-4 mr-2" />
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
        <div className="grid grid-cols-3 gap-4">
          <KanbanColumn
            title="TO DO"
            status="todo"
            tasks={todoTasks}
            color="bg-gray-400"
            onUpdateTaskStatus={onUpdateTaskStatus}
            onAddTask={onAddTask}
            onDeleteTask={onDeleteTask}
          />
          
          <KanbanColumn
            title="IN PROGRESS"
            status="in-progress"
            tasks={inProgressTasks}
            color="bg-blue-500"
            onUpdateTaskStatus={onUpdateTaskStatus}
            onAddTask={onAddTask}
            onDeleteTask={onDeleteTask}
          />
          
          <KanbanColumn
            title="COMPLETE"
            status="complete"
            tasks={completeTasks}
            color="bg-green-500"
            onUpdateTaskStatus={onUpdateTaskStatus}
            onAddTask={onAddTask}
            onDeleteTask={onDeleteTask}
          />
        </div>
      </div>
    </div>
  );
}