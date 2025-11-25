import { useState, useRef, useEffect } from "react";
import { Task } from "../App";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Checkbox } from "./ui/checkbox";
import { 
  Plus, 
  MoreHorizontal, 
  List, 
  LayoutGrid, 
  Calendar, 
  Table as TableIcon,
  ChevronDown,
  ChevronRight,
  Flag,
} from "lucide-react";

interface GanttViewProps {
  tasks: Task[];
  onUpdateTaskStatus: (taskId: string, newStatus: Task["status"]) => void;
  onToggleView: (view: "board" | "table" | "list" | "gantt") => void;
}

export function GanttView({ tasks, onUpdateTaskStatus, onToggleView }: GanttViewProps) {
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(new Set(["project-taskflow"]));
  
  // Generate date range for the next 2 weeks
  const generateDateRange = () => {
    const dates = [];
    const today = new Date();
    const startDate = new Date(today);
    startDate.setDate(today.getDate() - 7);
    
    for (let i = 0; i < 21; i++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);
      dates.push(date);
    }
    return dates;
  };

  const dates = generateDateRange();

  const formatDateHeader = (date: Date) => {
    const days = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
    const day = days[date.getDay()];
    return `${day} ${date.getDate()}`;
  };

  const formatWeekRange = (date: Date) => {
    const month = date.toLocaleDateString('en-US', { month: 'short' });
    const endDate = new Date(date);
    endDate.setDate(date.getDate() + 6);
    return `${month} ${date.getDate()} - ${endDate.getDate()}`;
  };

  const toggleGroup = (groupId: string) => {
    const newExpanded = new Set(expandedGroups);
    if (newExpanded.has(groupId)) {
      newExpanded.delete(groupId);
    } else {
      newExpanded.add(groupId);
    }
    setExpandedGroups(newExpanded);
  };

  // Calculate bar position and width based on due date
  const getTaskBarStyle = (task: Task, index: number) => {
    // For demonstration, we'll create bars of varying lengths
    // In a real app, you'd use start/end dates from the task
    const startOffset = index * 2 + 5; // Days from the start
    const duration = 3 + (index % 4); // Task duration in days
    
    const dayWidth = 100 / dates.length;
    const left = `${startOffset * dayWidth}%`;
    const width = `${duration * dayWidth}%`;
    
    return { left, width };
  };

  const getPriorityColor = (priority?: string) => {
    if (priority === "urgent") return "bg-orange-400";
    return "bg-blue-400";
  };

  const renderTaskRow = (task: Task, index: number) => {
    const barStyle = getTaskBarStyle(task, index);
    const isUrgent = task.priority === "urgent";
    
    return (
      <div 
        key={task.id}
        className="flex items-center border-b border-gray-100 hover:bg-gray-50 group"
      >
        {/* Left side - Task info */}
        <div className="w-80 flex items-center gap-2 px-4 py-2 border-r border-gray-200">
          <Checkbox className="flex-shrink-0" />
          <div className="flex items-center gap-2 flex-1 min-w-0">
            {isUrgent && (
              <div className="w-2 h-2 rounded-full bg-orange-400 flex-shrink-0"></div>
            )}
            <span className="text-sm truncate">{task.title}</span>
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100 flex-shrink-0"
          >
            <MoreHorizontal className="h-3 w-3" />
          </Button>
        </div>
        
        {/* Right side - Timeline */}
        <div className="flex-1 relative h-10 px-2">
          <div 
            className={`absolute top-1/2 -translate-y-1/2 h-6 rounded ${getPriorityColor(task.priority)} cursor-pointer hover:opacity-80 transition-opacity`}
            style={{
              left: barStyle.left,
              width: barStyle.width,
            }}
          ></div>
        </div>
      </div>
    );
  };

  const renderGroup = (groupName: string, groupId: string, groupTasks: Task[]) => {
    const isExpanded = expandedGroups.has(groupId);
    
    return (
      <div key={groupId} className="border-b border-gray-200">
        {/* Group Header */}
        <div 
          className="flex items-center cursor-pointer hover:bg-gray-50"
          onClick={() => toggleGroup(groupId)}
        >
          <div className="w-80 flex items-center gap-2 px-4 py-2 border-r border-gray-200">
            {isExpanded ? (
              <ChevronDown className="h-4 w-4 text-gray-500" />
            ) : (
              <ChevronRight className="h-4 w-4 text-gray-500" />
            )}
            <span className="text-sm">{groupName}</span>
            <Badge variant="outline" className="ml-auto text-xs">
              {groupTasks.length}
            </Badge>
          </div>
          <div className="flex-1"></div>
        </div>
        
        {/* Group Tasks */}
        {isExpanded && groupTasks.map((task, idx) => renderTaskRow(task, idx))}
      </div>
    );
  };

  // Group dates by week for header
  const weekGroups: { start: Date; end: Date; dates: Date[] }[] = [];
  let currentWeek: Date[] = [];
  
  dates.forEach((date, index) => {
    currentWeek.push(date);
    if (currentWeek.length === 7 || index === dates.length - 1) {
      weekGroups.push({
        start: currentWeek[0],
        end: currentWeek[currentWeek.length - 1],
        dates: [...currentWeek],
      });
      currentWeek = [];
    }
  });

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-white">
      {/* Toolbar */}
      <div className="px-6 py-4 bg-white border-b flex-shrink-0">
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
              className="bg-blue-50 text-blue-600"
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
              Today
            </Button>
            <Button variant="outline" size="sm">
              Week
            </Button>
            <Button variant="outline" size="sm">
              Auto fit
            </Button>
            <Button variant="outline" size="sm">
              Export
            </Button>
            <Button size="sm" className="bg-black text-white hover:bg-gray-800">
              <Plus className="h-4 w-4 mr-2" />
              Task
            </Button>
          </div>
        </div>
      </div>

      {/* Gantt Chart */}
      <div className="flex-1 overflow-auto">
        <div className="min-w-max">
          {/* Timeline Header */}
          <div className="sticky top-0 z-10 bg-white border-b border-gray-200">
            {/* Week header row */}
            <div className="flex">
              <div className="w-80 border-r border-gray-200 px-4 py-2 bg-gray-50">
                <span className="text-xs text-gray-600">Name</span>
              </div>
              {weekGroups.map((week, idx) => (
                <div 
                  key={idx}
                  className="flex-1 px-2 py-2 text-center border-r border-gray-200 bg-gray-50"
                  style={{ minWidth: `${100 / weekGroups.length}%` }}
                >
                  <span className="text-xs text-gray-600">
                    {formatWeekRange(week.start)}
                  </span>
                </div>
              ))}
            </div>
            
            {/* Day header row */}
            <div className="flex">
              <div className="w-80 border-r border-gray-200 bg-white"></div>
              {dates.map((date, idx) => (
                <div 
                  key={idx}
                  className={`flex-1 px-1 py-2 text-center text-xs border-r border-gray-100 ${
                    date.getDay() === 0 || date.getDay() === 6 ? 'bg-gray-50' : 'bg-white'
                  }`}
                  style={{ minWidth: '50px' }}
                >
                  <div className={`${
                    date.toDateString() === new Date().toDateString() 
                      ? 'text-red-500 font-semibold' 
                      : 'text-gray-500'
                  }`}>
                    {formatDateHeader(date)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Task Groups */}
          <div className="bg-white">
            {renderGroup("Project TaskFlow", "project-taskflow", tasks)}
          </div>
          
          {/* Add Task Button */}
          <div className="border-b border-gray-200">
            <div className="w-80 px-4 py-2">
              <Button 
                variant="ghost" 
                className="w-full justify-start text-gray-500 h-auto"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Task
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
