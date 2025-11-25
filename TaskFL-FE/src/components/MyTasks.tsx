import { useState } from "react";
import { Task } from "../App";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Checkbox } from "./ui/checkbox";
import { 
  Plus, 
  ChevronDown,
  ChevronRight,
  Hash,
  FileText,
  MoreHorizontal,
  Filter,
  Search,
  Calendar as CalendarIcon,
  Settings,
  Flag,
  Grip,
} from "lucide-react";

interface MyTasksProps {
  tasks: Task[];
  onUpdateTaskStatus: (taskId: string, newStatus: Task["status"]) => void;
  onNavigate?: (view: string) => void;
}

export function MyTasks({ tasks, onUpdateTaskStatus, onNavigate }: MyTasksProps) {
  const [myWorkTab, setMyWorkTab] = useState<"to-do" | "done" | "delegated">("to-do");
  const [assignedTab, setAssignedTab] = useState<"all" | "in-progress">("in-progress");
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(["today", "to-do"]));

  const toggleSection = (section: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(section)) {
      newExpanded.delete(section);
    } else {
      newExpanded.add(section);
    }
    setExpandedSections(newExpanded);
  };

  const recentItems = [
    { icon: <Hash className="w-3.5 h-3.5 text-gray-500" />, title: "Project TaskFlow", subtitle: "in Team Space" },
    { icon: <Hash className="w-3.5 h-3.5 text-gray-500" />, title: "My Ban List", subtitle: "" },
    { icon: <FileText className="w-3.5 h-3.5 text-gray-500" />, title: "huy", subtitle: "in My Ban List" },
    { icon: <FileText className="w-3.5 h-3.5 text-gray-500" />, title: "Sơ đồ tiến triển dự án 3 tuần", subtitle: "in Project TaskFlow" },
    { icon: <FileText className="w-3.5 h-3.5 text-gray-500" />, title: "My dung API dang nhap nguoi dung", subtitle: "in Project TaskFlow" },
    { icon: <FileText className="w-3.5 h-3.5 text-gray-500" />, title: "My dung API dang ky nguoi dung", subtitle: "in Project TaskFlow" },
    { icon: <FileText className="w-3.5 h-3.5 text-gray-500" />, title: "Thiết kế giao diện đăng ký người dùng", subtitle: "in Project TaskFlow" },
    { icon: <FileText className="w-3.5 h-3.5 text-gray-500" />, title: "Create doi login user", subtitle: "in Project TaskFlow" },
    { icon: <FileText className="w-3.5 h-3.5 text-gray-500" />, title: "Create doi user register", subtitle: "in Project TaskFlow" },
  ];

  const inProgressTasks = tasks.filter(t => t.status === "in-progress");
  const todoTasks = tasks.filter(t => t.status === "todo");

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-gray-50">
      {/* Header */}
      <div className="px-6 py-4 bg-white border-b flex-shrink-0">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl">Good morning, Huy</h1>
          </div>
          
          <div className="flex items-center gap-2">
            <Button size="sm" className="bg-black text-white hover:bg-gray-800 h-8">
              <Plus className="h-4 w-4 mr-1.5" />
              Create view
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="grid grid-cols-[1fr_400px] gap-6 p-6 max-w-[1800px]">
          {/* Left Column */}
          <div className="space-y-6">
            {/* Recents Section */}
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <h3 className="text-sm mb-3">Recents</h3>
              <div className="space-y-1">
                {recentItems.map((item, idx) => (
                  <button
                    key={idx}
                    className="w-full flex items-center gap-2 px-2 py-1.5 hover:bg-gray-50 rounded text-left"
                  >
                    {item.icon}
                    <span className="text-sm flex-1">{item.title}</span>
                    {item.subtitle && (
                      <span className="text-xs text-gray-400">{item.subtitle}</span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* My Work Section */}
            <div className="bg-white rounded-lg border border-gray-200">
              <div className="p-4 border-b border-gray-200">
                <h3 className="text-sm mb-3">My Work</h3>
                <div className="flex items-center gap-1 border-b border-gray-200">
                  <button
                    className={`px-3 py-1.5 text-sm ${
                      myWorkTab === "to-do"
                        ? "border-b-2 border-blue-500 -mb-[1px]"
                        : "text-gray-500"
                    }`}
                    onClick={() => setMyWorkTab("to-do")}
                  >
                    To Do
                  </button>
                  <button
                    className={`px-3 py-1.5 text-sm ${
                      myWorkTab === "done"
                        ? "border-b-2 border-blue-500 -mb-[1px]"
                        : "text-gray-500"
                    }`}
                    onClick={() => setMyWorkTab("done")}
                  >
                    Done
                  </button>
                  <button
                    className={`px-3 py-1.5 text-sm ${
                      myWorkTab === "delegated"
                        ? "border-b-2 border-blue-500 -mb-[1px]"
                        : "text-gray-500"
                    }`}
                    onClick={() => setMyWorkTab("delegated")}
                  >
                    Delegated
                  </button>
                </div>
              </div>

              <div className="p-3">
                <div className="text-center py-8 text-sm text-gray-400">
                  Tasks and pages assigned to you will appear here.
                </div>
              </div>

              {/* Collapsible Sections */}
              <div className="border-t border-gray-200">
                {/* Today */}
                <button
                  className="w-full flex items-center gap-2 px-4 py-2 hover:bg-gray-50 border-b border-gray-100"
                  onClick={() => toggleSection("today")}
                >
                  {expandedSections.has("today") ? (
                    <ChevronDown className="h-4 w-4 text-gray-500" />
                  ) : (
                    <ChevronRight className="h-4 w-4 text-gray-500" />
                  )}
                  <span className="text-sm">Today</span>
                  <Badge variant="outline" className="ml-auto text-xs">0</Badge>
                </button>

                {/* Overdue */}
                <button
                  className="w-full flex items-center gap-2 px-4 py-2 hover:bg-gray-50 border-b border-gray-100"
                  onClick={() => toggleSection("overdue")}
                >
                  {expandedSections.has("overdue") ? (
                    <ChevronDown className="h-4 w-4 text-gray-500" />
                  ) : (
                    <ChevronRight className="h-4 w-4 text-gray-500" />
                  )}
                  <span className="text-sm">Overdue</span>
                  <Badge variant="outline" className="ml-auto text-xs">0</Badge>
                </button>

                {/* Next */}
                <button
                  className="w-full flex items-center gap-2 px-4 py-2 hover:bg-gray-50 border-b border-gray-100"
                  onClick={() => toggleSection("next")}
                >
                  {expandedSections.has("next") ? (
                    <ChevronDown className="h-4 w-4 text-gray-500" />
                  ) : (
                    <ChevronRight className="h-4 w-4 text-gray-500" />
                  )}
                  <span className="text-sm">Next</span>
                  <Badge variant="outline" className="ml-auto text-xs">0</Badge>
                </button>

                {/* Unscheduled */}
                <button
                  className="w-full flex items-center gap-2 px-4 py-2 hover:bg-gray-50"
                  onClick={() => toggleSection("unscheduled")}
                >
                  {expandedSections.has("unscheduled") ? (
                    <ChevronDown className="h-4 w-4 text-gray-500" />
                  ) : (
                    <ChevronRight className="h-4 w-4 text-gray-500" />
                  )}
                  <span className="text-sm">Unscheduled</span>
                  <Badge variant="outline" className="ml-auto text-xs">0</Badge>
                </button>
              </div>
            </div>

            {/* Personal List */}
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm">Personal List</h3>
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                    <Filter className="h-3.5 w-3.5" />
                  </Button>
                  <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                    <MoreHorizontal className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
              <div className="flex items-center gap-2 mb-3">
                <Button variant="ghost" size="sm" className="h-6 px-2 text-xs bg-gray-100">
                  <Grip className="h-3 w-3 mr-1" />
                  Track
                </Button>
                <Button variant="ghost" size="sm" className="h-6 px-2 text-xs">
                  <Search className="h-3 w-3" />
                </Button>
              </div>
              <div className="text-center py-4 text-sm text-gray-400">
                No items
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Agenda */}
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm">Agenda</h3>
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                    <CalendarIcon className="h-3.5 w-3.5" />
                  </Button>
                  <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                    <MoreHorizontal className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
              
              <div className="space-y-2">
                <button className="w-full flex items-center gap-2 px-2 py-1.5 hover:bg-gray-50 rounded text-left">
                  <ChevronRight className="h-4 w-4 text-gray-400" />
                  <span className="text-sm">Tue, Nov 25</span>
                </button>
              </div>

              <div className="mt-6 text-center py-8">
                <CalendarIcon className="h-12 w-12 mx-auto text-gray-300 mb-2" />
                <p className="text-sm text-gray-400">Your calendar events will appear here</p>
              </div>
            </div>

            {/* Assigned to me */}
            <div className="bg-white rounded-lg border border-gray-200">
              <div className="p-4 border-b border-gray-200">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm">Assigned to me</h3>
                  <div className="flex items-center gap-1">
                    <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                      <Filter className="h-3.5 w-3.5" />
                    </Button>
                    <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                      <Search className="h-3.5 w-3.5" />
                    </Button>
                    <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                      <Settings className="h-3.5 w-3.5" />
                    </Button>
                    <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                      <MoreHorizontal className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>

                <div className="flex items-center gap-1 border-b border-gray-200">
                  <button
                    className={`px-3 py-1.5 text-xs ${
                      assignedTab === "all"
                        ? "border-b-2 border-blue-500 -mb-[1px]"
                        : "text-gray-500"
                    }`}
                    onClick={() => setAssignedTab("all")}
                  >
                    All
                  </button>
                  <button
                    className={`px-3 py-1.5 text-xs ${
                      assignedTab === "in-progress"
                        ? "border-b-2 border-blue-500 -mb-[1px] bg-blue-50"
                        : "text-gray-500"
                    }`}
                    onClick={() => setAssignedTab("in-progress")}
                  >
                    In progress
                  </button>
                  <Badge className="ml-1 bg-blue-500 text-white text-xs h-5 px-2">3</Badge>
                </div>
              </div>

              <div className="p-3 space-y-1">
                {inProgressTasks.slice(0, 3).map((task) => (
                  <div key={task.id} className="flex items-start gap-2 px-2 py-2 hover:bg-gray-50 rounded">
                    <Checkbox className="mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm">{task.title}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="text-xs text-gray-400">📋</span>
                      <span className="text-xs text-gray-400">{task.dueDate}</span>
                    </div>
                  </div>
                ))}
              </div>

              <button className="w-full text-center py-2 text-xs text-blue-500 hover:bg-gray-50 border-t border-gray-200">
                Add Task
              </button>
            </div>

            {/* TO DO */}
            <div className="bg-white rounded-lg border border-gray-200">
              <div className="p-4 border-b border-gray-200">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <button onClick={() => toggleSection("to-do")}>
                      {expandedSections.has("to-do") ? (
                        <ChevronDown className="h-4 w-4 text-gray-500" />
                      ) : (
                        <ChevronRight className="h-4 w-4 text-gray-500" />
                      )}
                    </button>
                    <h3 className="text-sm">TO DO</h3>
                    <Badge variant="outline" className="text-xs">5</Badge>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                      <Filter className="h-3.5 w-3.5" />
                    </Button>
                    <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                      <Search className="h-3.5 w-3.5" />
                    </Button>
                    <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                      <Settings className="h-3.5 w-3.5" />
                    </Button>
                    <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                      <MoreHorizontal className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs text-gray-500 px-8">
                  <div className="flex-1">Name</div>
                  <div className="w-20">Priority</div>
                  <div className="w-20">Due date</div>
                  <div className="w-6"></div>
                </div>
              </div>

              {expandedSections.has("to-do") && (
                <div className="p-3 space-y-1">
                  {todoTasks.slice(0, 5).map((task) => (
                    <div key={task.id} className="flex items-center gap-3 px-2 py-2 hover:bg-gray-50 rounded">
                      <Checkbox />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm">{task.title}</p>
                      </div>
                      <div className="w-20 flex items-center gap-1">
                        <Flag className="w-3.5 h-3.5 text-orange-500 fill-orange-500" />
                        <span className="text-xs">High</span>
                      </div>
                      <div className="w-20">
                        <span className="text-xs text-red-400">{task.dueDate}</span>
                      </div>
                      <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                        <MoreHorizontal className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Assigned comments */}
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <h3 className="text-sm mb-3">Assigned comments</h3>
              <div className="text-center py-4 text-sm text-gray-400">
                No assigned comments
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
