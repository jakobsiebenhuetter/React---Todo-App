import { useState } from "react";
import { Outlet, useNavigation } from "react-router";
import { getAllTasksAndProjects } from "./util/utils";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import ProjectsTasksProvider from "./store/projects-tasks-context";
import type { TLayoutLoaderData } from "./types";

import { isAuth } from "./util/auth";

export default function Layout() {
  const navigation = useNavigation();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  return (
    <ProjectsTasksProvider>
      <>
        <Header
          className={"bg-amber-400"}
          sidebarOpen={sidebarOpen}
          onToggleSidebar={() => setSidebarOpen(open => !open)}
        />
        <div className="flex min-h-[calc(100vh-60px)]">
          {sidebarOpen && <Sidebar />}
          <main className="min-w-0 flex-1">
            {navigation.state === "loading" && (
              <h1 className="flex min-h-[calc(100vh-60px)] items-center justify-center font-mono text-lg font-bold uppercase tracking-wide text-slate-700 animate-pulse">
                Daten werden geladen...
              </h1>
            )}
            {navigation.state === "idle" &&  <Outlet />}
          </main>
        </div>
      </>
    </ProjectsTasksProvider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export async function loader(): Promise<TLayoutLoaderData> {
  await isAuth();
  const {tasks, projects} = await getAllTasksAndProjects();
  
  return {
    tasks,
    projects
  }
}
