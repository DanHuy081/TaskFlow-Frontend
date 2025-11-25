import { 
  Home, 
  Inbox, 
  FileText, 
  CheckSquare, 
  Calendar,
  Star,
  ChevronDown,
  Plus,
  Hash,
  StickyNote
} from "lucide-react";
import { Button } from "./ui/button";

interface SidebarProps {
  currentView?: string;
  onNavigate?: (view: string) => void;
}

export function Sidebar({ currentView, onNavigate }: SidebarProps) {
  return (
    <div className="w-64 bg-[#1a1d29] text-white flex flex-col">
      <div className="p-4 border-b border-gray-700">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-purple-600 rounded flex items-center justify-center">
            <span>H</span>
          </div>
          <span>Huy Dan's Workspace</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <nav className="space-y-1">
          <Button 
            variant="ghost" 
            className={`w-full justify-start hover:bg-gray-700 ${
              currentView === "home" ? "text-white bg-gray-700" : "text-white"
            }`}
            onClick={() => onNavigate?.("home")}
          >
            <Home className="mr-3 h-4 w-4" />
            Home
            <Plus className="ml-auto h-4 w-4" />
          </Button>
          
          <Button variant="ghost" className="w-full justify-start text-gray-400 hover:bg-gray-700 hover:text-white">
            <Inbox className="mr-3 h-4 w-4" />
            Inbox
          </Button>
          
          <Button variant="ghost" className="w-full justify-start text-gray-400 hover:bg-gray-700 hover:text-white">
            <FileText className="mr-3 h-4 w-4" />
            Docs & Comments
          </Button>
          
          <Button variant="ghost" className="w-full justify-start text-gray-400 hover:bg-gray-700 hover:text-white">
            <CheckSquare className="mr-3 h-4 w-4" />
            My Tasks
          </Button>
          
          <div className="pl-6 space-y-1 mt-1">
            <Button 
              variant="ghost" 
              className={`w-full justify-start hover:bg-gray-700 ${
                currentView === "assigned-to-me" ? "text-white bg-gray-700" : "text-gray-400"
              }`}
              onClick={() => onNavigate?.("assigned-to-me")}
            >
              <span className="mr-2 text-blue-500">●</span>
              Assigned to me
            </Button>
            <Button 
              variant="ghost" 
              className="w-full justify-start text-gray-400 hover:bg-gray-700 hover:text-white"
            >
              <Calendar className="mr-3 h-4 w-4" />
              Today & Overdue
              <span className="ml-auto text-xs">0</span>
            </Button>
            <Button 
              variant="ghost" 
              className={`w-full justify-start hover:bg-gray-700 hover:text-white ${
                currentView === "personal-list" ? "text-white bg-gray-700" : "text-gray-400"
              }`}
              onClick={() => onNavigate?.("personal-list")}
            >
              <FileText className="mr-3 h-4 w-4" />
              Personal List
            </Button>
          </div>
          
          <Button variant="ghost" className="w-full justify-start text-gray-400 hover:bg-gray-700 hover:text-white mt-2">
            More
          </Button>
        </nav>

        <div className="mt-6">
          <div className="text-xs text-gray-500 mb-2">Favorites</div>
          <div className="text-xs text-gray-400 pl-4 py-2">
            Click ⭐ to add favorites to your sidebar
          </div>
        </div>

        <div className="mt-6">
          <div className="flex items-center justify-between mb-2">
            <div className="text-xs text-gray-500">Spaces</div>
          </div>
          
          <div className="space-y-1">
            <Button variant="ghost" className="w-full justify-start text-gray-400 hover:bg-gray-700 hover:text-white">
              <Hash className="mr-2 h-4 w-4" />
              All Tasks - Huy Dan's Workspace
            </Button>
            
            <Button variant="ghost" className="w-full justify-start text-gray-400 hover:bg-gray-700 hover:text-white">
              <Hash className="mr-2 h-4 w-4 text-blue-500" />
              Team Space
            </Button>
            
            <div className="pl-4 space-y-1">
              <Button 
                variant="ghost" 
                className={`w-full justify-start hover:bg-gray-700 ${
                  currentView === "project-taskflow" || (!currentView && currentView !== "assigned-to-me") 
                    ? "text-white bg-gray-700" 
                    : "text-gray-400"
                }`}
                onClick={() => onNavigate?.("project-taskflow")}
              >
                <Hash className="mr-2 h-4 w-4" />
                Project TaskFlow
                <ChevronDown className="ml-auto h-4 w-4" />
              </Button>
              
              <div className="pl-4 space-y-1">
                <Button variant="ghost" className="w-full justify-start text-gray-400 hover:bg-gray-700 hover:text-white">
                  <Hash className="mr-2 h-4 w-4" />
                  Project 2
                </Button>
                <Button variant="ghost" className="w-full justify-start text-gray-400 hover:bg-gray-700 hover:text-white">
                  <FileText className="mr-2 h-4 w-4" />
                  Get Started with ClickUp
                </Button>
                <Button variant="ghost" className="w-full justify-start text-gray-400 hover:bg-gray-700 hover:text-white">
                  <StickyNote className="mr-2 h-4 w-4 text-blue-500" />
                  Project Notes
                </Button>
              </div>
              
              <Button variant="ghost" className="w-full justify-start text-gray-400 hover:bg-gray-700 hover:text-white">
                New Space
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 border-t border-gray-700">
        <Button variant="ghost" className="w-full justify-start text-gray-400 hover:bg-gray-700 hover:text-white">
          Customize Sidebar
        </Button>
      </div>
    </div>
  );
}