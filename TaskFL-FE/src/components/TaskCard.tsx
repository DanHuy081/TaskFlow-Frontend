import { Task } from "../App";
import { MessageSquare, Paperclip, Calendar, MoreHorizontal, Trash2 } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { useDrag } from "react-dnd";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

interface TaskCardProps {
  task: Task;
  onUpdateStatus: (taskId: string, newStatus: Task["status"]) => void;
  onDelete: (taskId: string) => void;
}

export function TaskCard({ task, onUpdateStatus, onDelete }: TaskCardProps) {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: "TASK",
    item: { id: task.id, status: task.status },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  return (
    <div 
      ref={drag}
      className="bg-white border rounded-lg p-3 hover:shadow-md transition-shadow cursor-pointer group"
      style={{ opacity: isDragging ? 0.5 : 1 }}
    >
      <div className="flex items-start justify-between mb-2">
        <div className="flex-1">
          <p className="text-sm">{task.title}</p>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button 
              variant="ghost" 
              size="sm" 
              className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100"
            >
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => onUpdateStatus(task.id, "todo")}>
              Move to To Do
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onUpdateStatus(task.id, "in-progress")}>
              Move to In Progress
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onUpdateStatus(task.id, "complete")}>
              Move to Complete
            </DropdownMenuItem>
            <DropdownMenuItem 
              className="text-red-600"
              onClick={() => onDelete(task.id)}
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      
      <div className="flex items-center gap-2 flex-wrap">
        {task.assignees.map((assignee, idx) => (
          <div 
            key={idx} 
            className="w-6 h-6 rounded-full bg-purple-600 flex items-center justify-center text-white text-xs"
          >
            {assignee === "user1" ? "H" : "T"}
          </div>
        ))}
        
        {task.priority && (
          <Badge 
            variant={task.priority === "urgent" ? "destructive" : "secondary"}
            className="text-xs"
          >
            {task.priority === "urgent" ? "Urgent" : "Normal"}
          </Badge>
        )}
        
        {task.dueDate && (
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <Calendar className="h-3 w-3" />
            {task.dueDate}
          </div>
        )}
      </div>
      
      <div className="flex items-center gap-3 mt-3 text-gray-400">
        {task.comments !== undefined && (
          <div className="flex items-center gap-1">
            <MessageSquare className="h-4 w-4" />
            <span className="text-xs">{task.comments}</span>
          </div>
        )}
        {task.attachments !== undefined && (
          <div className="flex items-center gap-1">
            <Paperclip className="h-4 w-4" />
            <span className="text-xs">{task.attachments}</span>
          </div>
        )}
      </div>
    </div>
  );
}