import { useState, useSyncExternalStore } from "react";
import { Outlet, useNavigation } from "react-router";
import { getAllTasksAndProjects } from "./util/utils";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import MobileSidebar from "./components/MobileSidebar";
import ProjectsTasksProvider from "./store/projects-tasks-context";
import type { TLayoutLoaderData } from "./types";

import { isAuth } from "./util/auth";

// Unter 768px (Tailwind "md") liegt die Sidebar als Overlay ueber dem Inhalt
const mobileQuery = "(max-width: 767px)";

function subscribeToMobileQuery(onChange: () => void) {
  const media = window.matchMedia(mobileQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function useIsMobile() {
  return useSyncExternalStore(subscribeToMobileQuery, () => window.matchMedia(mobileQuery).matches);
}

export default function Layout() {
  const navigation = useNavigation();
  const isMobile = useIsMobile();
  // Zwei getrennte Zustaende: am Desktop standardmaessig offen, mobil zu
  const [desktopOpen, setDesktopOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const sidebarOpen = isMobile ? mobileOpen : desktopOpen;

  function toggleSidebar() {
    if (isMobile) {
      setMobileOpen(open => !open);
    } else {
      setDesktopOpen(open => !open);
    }
  }
  return (
    <ProjectsTasksProvider>
      <>
        <Header
          className={"bg-amber-400"}
          sidebarOpen={sidebarOpen}
          onToggleSidebar={toggleSidebar}
        />
        <div className="flex min-h-[calc(100vh-60px)]">
          {!isMobile && desktopOpen && <Sidebar className="w-56 shrink-0 border-r border-slate-200" />}
          {isMobile && <MobileSidebar open={mobileOpen} onOpenChange={setMobileOpen} />}
          <div className="min-w-0 flex-1">
            {navigation.state === "loading" && (
              <h1 className="flex min-h-[calc(100vh-60px)] items-center justify-center font-mono text-lg font-bold uppercase tracking-wide text-slate-700 animate-pulse">
                Daten werden geladen...
              </h1>
            )}
            {navigation.state === "idle" &&  <Outlet />}
          </div>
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
