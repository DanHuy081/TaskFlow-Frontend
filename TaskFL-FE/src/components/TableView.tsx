import { Task } from "../App";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Checkbox } from "./ui/checkbox";
import { Plus, MoreHorizontal, List, LayoutGrid, Calendar, Table as TableIcon } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

interface TableViewProps {
  tasks: Task[];
  onUpdateTaskStatus: (taskId: string, newStatus: Task["status"]) => void;
  onToggleView: (view: "board" | "table" | "list" | "gantt") => void;
}

export function TableView({ tasks, onUpdateTaskStatus, onToggleView }: TableViewProps) {
  const getStatusBadge = (status: Task["status"]) => {
    switch (status) {
      case "in-progress":
        return (
          <Badge className="bg-blue-500 hover:bg-blue-600 text-white">
            IN PROGRESS
          </Badge>
        );
      case "todo":
        return (
          <Badge variant="outline" className="border-gray-400 text-gray-700">
            TO DO
          </Badge>
        );
      case "complete":
        return (
          <Badge className="bg-green-500 hover:bg-green-600 text-white">
            COMPLETE
          </Badge>
        );
    }
  };

  const getPriorityBadge = (priority?: string) => {
    if (!priority) return null;
    
    if (priority === "urgent") {
      return (
        <Badge variant="destructive" className="bg-red-500">
          Urgent
        </Badge>
      );
    }
    return null;
  };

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
              className="bg-blue-50 text-blue-600"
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
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">
                  <Checkbox />
                </TableHead>
                <TableHead className="w-[40%]">Name</TableHead>
                <TableHead className="w-[15%]">Assignee</TableHead>
                <TableHead className="w-[15%]">Status</TableHead>
                <TableHead className="w-[15%]">Due date</TableHead>
                <TableHead className="w-[15%]">Priority</TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tasks.map((task) => (
                <TableRow key={task.id} className="hover:bg-gray-50">
                  <TableCell>
                    <Checkbox />
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${
                        task.status === "in-progress" 
                          ? "bg-blue-500" 
                          : task.status === "complete"
                          ? "bg-green-500"
                          : "bg-gray-400"
                      }`}></div>
                      <span>{task.title}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      {task.assignees.map((assignee, idx) => (
                        <div 
                          key={idx} 
                          className="w-6 h-6 rounded-full bg-purple-600 flex items-center justify-center text-white text-xs border-2 border-white -ml-1 first:ml-0"
                          title={assignee}
                        >
                          {assignee === "user1" ? "H" : "T"}
                        </div>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(task.status)}
                  </TableCell>
                  <TableCell className="text-gray-600">
                    {task.dueDate || "-"}
                  </TableCell>
                  <TableCell>
                    {getPriorityBadge(task.priority)}
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}