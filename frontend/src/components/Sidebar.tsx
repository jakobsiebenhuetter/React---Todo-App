import { NavLink, useRouteLoaderData } from "react-router";

import type { TLayoutLoaderData } from "../types";

const headingClass = "mt-4 mb-1 px-3 font-mono text-xs font-bold tracking-wide text-slate-500 uppercase";

// NavLink uebergibt isActive: der aktuelle Eintrag wird hervorgehoben
function linkClass({ isActive }: { isActive: boolean }) {
    const base = "flex min-h-11 items-center justify-between gap-2 rounded-md px-3 py-2 text-sm md:min-h-0";
    return isActive ? `${base} bg-amber-100 font-semibold text-slate-900` : `${base} text-slate-700 hover:bg-slate-100`;
}

interface ISidebarProps {
    className?: string;
    // Wird nach dem Klick auf einen Eintrag aufgerufen (mobil: Overlay schliessen)
    onNavigate?: () => void;
}

export default function Sidebar({ className = '', onNavigate }: ISidebarProps) {
    const data = useRouteLoaderData("root") as TLayoutLoaderData;
    const completedCount = data.tasks.filter(task => task.completed).length;

    return (
        <aside className={`bg-white p-3 ${className}`}>
            <nav aria-label="Hauptnavigation">
                <ul className="flex list-none flex-col gap-1">
                    <li>
                        <NavLink to="/" end className={linkClass} onClick={onNavigate}>Allgemein</NavLink>
                    </li>
                    <li>
                        <NavLink to="/completed" className={linkClass} onClick={onNavigate}>
                            <span>Erledigt</span>
                            <span className="rounded-full bg-slate-200 px-2 text-xs font-bold text-slate-700">
                                {completedCount}
                            </span>
                        </NavLink>
                    </li>
                </ul>

                <h2 className={headingClass}>Projekte</h2>
                <ul className="flex list-none flex-col gap-1">
                    {data.projects.map(project => (
                        <li key={project.uuid}>
                            <NavLink to={`/project/${project.uuid}`} className={linkClass} onClick={onNavigate}>
                                <span className="truncate">{project.title}</span>
                            </NavLink>
                        </li>
                    ))}
                    <li>
                        <NavLink to="/todo/new-project" className={linkClass} onClick={onNavigate}>+ Neues Projekt</NavLink>
                    </li>
                </ul>
            </nav>
        </aside>
    );
}
