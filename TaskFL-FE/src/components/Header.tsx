import { 
  Search, 
  Settings, 
  Zap, 
  UserPlus,
  ChevronDown,
  MoreHorizontal
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

export function Header() {
  return (
    <div className="border-b bg-white px-6 py-3">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 text-gray-600">
            <Hash className="h-4 w-4 text-blue-500" />
            <span className="text-sm">Team Space</span>
            <span className="text-gray-400">/</span>
            <Hash className="h-4 w-4" />
            <span className="text-sm">Project TaskFlow</span>
            <Star className="h-4 w-4 ml-2" />
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input 
              placeholder="Search task" 
              className="pl-10 w-64"
            />
          </div>
          <Button variant="ghost" size="icon">
            <Settings className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon">
            <Zap className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon">
            <UserPlus className="h-4 w-4" />
          </Button>
          <div className="flex items-center gap-1">
            <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center text-white">
              H
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Hash({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="4" y1="9" x2="20" y2="9"></line>
      <line x1="4" y1="15" x2="20" y2="15"></line>
      <line x1="10" y1="3" x2="8" y2="21"></line>
      <line x1="16" y1="3" x2="14" y2="21"></line>
    </svg>
  );
}

function Star({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
    </svg>
  );
}
