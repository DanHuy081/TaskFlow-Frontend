import { useState } from "react";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { Sidebar } from "./components/Sidebar";
import { KanbanBoard } from "./components/KanbanBoard";
import { TableView } from "./components/TableView";
import { ListView } from "./components/ListView";
import { GanttView } from "./components/GanttView";
import { AssignedToMe } from "./components/AssignedToMe";
import { PersonalList } from "./components/PersonalList";
import { MyTasks } from "./components/MyTasks";
import { Header } from "./components/Header";

export interface Task {
  id: string;
  title: string;
  status: "todo" | "in-progress" | "complete";
  priority?: "urgent" | "normal";
  assignees: string[];
  dueDate?: string;
  comments?: number;
  attachments?: number;
}

export default function App() {
  const [currentView, setCurrentView] = useState<"board" | "table" | "list" | "gantt">("list");
  const [currentPage, setCurrentPage] = useState<"project-taskflow" | "assigned-to-me" | "personal-list" | "home">("home");
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: "1",
      title: "Thiết kế giao diện đăng ký người dùng",
      status: "in-progress",
      priority: "urgent",
      assignees: ["user1", "user2"],
      comments: 2,
      dueDate: "7/14/25",
    },
    {
      id: "2",
      title: "Xây dựng API đăng nhập người dùng",
      status: "in-progress",
      assignees: ["user1"],
      comments: 1,
      dueDate: "7/13/25",
    },
    {
      id: "3",
      title: "Xây dựng API đăng ký người dùng",
      status: "in-progress",
      priority: "urgent",
      assignees: ["user1"],
      comments: 3,
      dueDate: "7/12/25",
    },
    {
      id: "4",
      title: "Work Smarter with ClickUp AI",
      status: "todo",
      priority: "urgent",
      assignees: ["user2"],
      dueDate: "7/14/25",
    },
    {
      id: "5",
      title: "Integrate Your Favorite Tools to ClickUp",
      status: "todo",
      priority: "urgent",
      assignees: ["user1", "user2"],
      dueDate: "7/13/25",
    },
    {
      id: "6",
      title: "Bring Your Team Onboard in Minutes",
      status: "todo",
      priority: "urgent",
      assignees: ["user1"],
      dueDate: "7/12/25",
    },
    {
      id: "7",
      title: "Design a Workflow That Works for You",
      status: "todo",
      priority: "urgent",
      assignees: ["user1"],
      dueDate: "7/11/25",
    },
    {
      id: "8",
      title: "Set up your Tasks in Just 5 Minutes",
      status: "todo",
      priority: "urgent",
      assignees: ["user1"],
      dueDate: "7/10/25",
    },
    {
      id: "9",
      title: "tạo giao CRUD cho task",
      status: "complete",
      priority: "normal",
      assignees: ["user1"],
      dueDate: "Oct 28",
    },
  ]);

  const updateTaskStatus = (taskId: string, newStatus: Task["status"]) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, status: newStatus } : task
    ));
  };

  const addTask = (status: Task["status"], title: string) => {
    const newTask: Task = {
      id: Date.now().toString(),
      title,
      status,
      assignees: [],
    };
    setTasks([...tasks, newTask]);
  };

  const deleteTask = (taskId: string) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="flex h-screen bg-white">
        <Sidebar currentView={currentPage} onNavigate={setCurrentPage} />
        <div className="flex-1 flex flex-col overflow-hidden">
          {currentPage === "home" ? (
            <>
              <MyTasks 
                tasks={tasks}
                onUpdateTaskStatus={updateTaskStatus}
                onNavigate={setCurrentPage}
              />
            </>
          ) : currentPage === "assigned-to-me" ? (
            <>
              <AssignedToMe 
                tasks={tasks}
                onUpdateTaskStatus={updateTaskStatus}
                onAddTask={addTask}
              />
            </>
          ) : currentPage === "personal-list" ? (
            <>
              <PersonalList 
                tasks={tasks}
                onUpdateTaskStatus={updateTaskStatus}
                onAddTask={addTask}
                onDeleteTask={deleteTask}
              />
            </>
          ) : (
            <>
              <Header />
              {currentView === "board" ? (
                <KanbanBoard 
                  tasks={tasks} 
                  onUpdateTaskStatus={updateTaskStatus}
                  onAddTask={addTask}
                  onDeleteTask={deleteTask}
                  onToggleView={setCurrentView}
                />
              ) : currentView === "table" ? (
                <TableView 
                  tasks={tasks}
                  onUpdateTaskStatus={updateTaskStatus}
                  onToggleView={setCurrentView}
                />
              ) : currentView === "gantt" ? (
                <GanttView 
                  tasks={tasks}
                  onUpdateTaskStatus={updateTaskStatus}
                  onToggleView={setCurrentView}
                />
              ) : (
                <ListView 
                  tasks={tasks}
                  onUpdateTaskStatus={updateTaskStatus}
                  onAddTask={addTask}
                  onToggleView={setCurrentView}
                />
              )}
            </>
          )}
        </div>
      </div>
    </DndProvider>
  );
}