import ProjectForm from '@/components/ProjectForm.tsx';
import { useContext } from 'react';
import {ProjectsTasksContext} from '@/store/projects-tasks-context.tsx';

export default function NewProjectPage() {
    const { saveNewProject } = useContext(ProjectsTasksContext);
    return (
        <div className="mx-auto w-full max-w-lg px-4 py-10">
            <h1 className="text-2xl font-bold text-slate-800">Neues Projekt</h1>
            <p className="mt-1 mb-6 text-sm text-slate-600">
                Fasse zusammengehörige Aufgaben in einem Projekt zusammen.
            </p>
            <ProjectForm handler={saveNewProject} />
        </div>
    );
}
