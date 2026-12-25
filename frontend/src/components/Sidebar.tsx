import { NavLink, useRouteLoaderData } from "react-router";

import type { TLayoutLoaderData } from "../types";

const headingClass = "mt-4 mb-1 px-3 font-mono text-xs font-bold tracking-wide text-slate-500 uppercase";

// NavLink uebergibt isActive: der aktuelle Eintrag wird hervorgehoben
function linkClass({ isActive }: { isActive: boolean }) {
    const base = "flex items-center justify-between gap-2 rounded-md px-3 py-2 text-sm";
    return isActive
        ? `${base} bg-amber-100 font-semibold text-slate-900`
        : `${base} text-slate-700 hover:bg-slate-100`;
}

export default function Sidebar() {
    const data = useRouteLoaderData("root") as TLayoutLoaderData;
    const completedCount = data.tasks.filter(task => task.completed).length;

    return (
        <aside className="w-56 shrink-0 border-r border-slate-200 bg-white p-3">
            <nav aria-label="Hauptnavigation">
                <ul className="flex list-none flex-col gap-1">
                    <li>
                        <NavLink to="/" end className={linkClass}>Allgemein</NavLink>
                    </li>
                    <li>
                        <NavLink to="/completed" className={linkClass}>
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
                            <NavLink to={`/project/${project.uuid}`} className={linkClass}>
                                <span className="truncate">{project.title}</span>
                            </NavLink>
                        </li>
                    ))}
                    <li>
                        <NavLink to="/todo/new-project" className={linkClass}>+ Neues Projekt</NavLink>
                    </li>
                </ul>
            </nav>
        </aside>
    );
}
