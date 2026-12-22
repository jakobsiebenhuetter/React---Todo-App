import { TTask, TPriority, TProject, TLayoutLoaderData } from "@/types";
import {createContext} from "react";
import {useLoaderData, useNavigate, useRevalidator} from "react-router";
import {saveTask, deleteTaskById, deleteProjectById, update, saveProject, savePositions} from '@/util/utils';

// Der Context haelt keine Serverdaten mehr. tasks und projects kommen aus dem
// Layout-Loader (useRouteLoaderData("root")). Hier liegen nur die Mutationen:
// erst auf dem Server speichern, dann die Loader neu laden (kein Optimistic UI).
interface IProjectsTasksContext {
  saveNewProject: (newProject: TProject) => Promise<void>;
  addTask: (task: TTask) => Promise<void>;
  updateTaskDetails: (task: TTask) => Promise<void>;
  reorderTasks: (tasks: TTask[]) => Promise<void>;
  deleteTask: (uuid: string) => Promise<void>;
  deleteProjects: (projectId: string) => Promise<void>;
  updateTaskText: (uuid: string, text: string) => Promise<void>;
  completeTask: (uuid: string) => Promise<void>;
  addPriority: (e: React.MouseEvent, uuid: string, priority: TPriority) => Promise<void>;
}

const ProjectsTasksContext = createContext<IProjectsTasksContext>({
    saveNewProject: async () => {},
    addTask: async () => {},
    updateTaskDetails: async () => {},
    reorderTasks: async () => {},
    deleteTask: async () => {},
    deleteProjects: async () => {},
    updateTaskText: async () => {},
    completeTask: async () => {},
    addPriority: async () => {},
});

function ProjectsTasksProvider({ children }: { children: React.ReactNode }) {
  // Nur zum Nachschlagen eines Tasks per uuid, nicht als eigene Kopie
  const data = useLoaderData<TLayoutLoaderData>();
  const revalidator = useRevalidator();
  const navigate = useNavigate();

  function findTask(taskId: string): TTask | undefined {
    return data.tasks.find((task) => task.uuid === taskId);
  }

  async function saveNewProject(newProject: TProject) {
    await saveProject(newProject);
    await revalidator.revalidate();
  }

  async function addTask(newTask: TTask) {
    await saveTask(newTask);
    await revalidator.revalidate();
  }

  async function deleteProjects(projectId: string) {
    await deleteProjectById(projectId);
    // Erst wegnavigieren, dann neu laden: sonst laedt der Loader der
    // Projektseite das gerade geloeschte Projekt nach.
    await navigate('/');
    await revalidator.revalidate();
  }

  // tasks in der neuen Reihenfolge einer Liste (nach Drag & Drop)
  async function reorderTasks(orderedTasks: TTask[]) {
    await savePositions(orderedTasks);
    await revalidator.revalidate();
  }

  async function deleteTask(taskId: string) {
    await deleteTaskById(taskId);
    await revalidator.revalidate();
  }

  async function updateTaskDetails(updatedTask: TTask) {
    await update(updatedTask);
    await revalidator.revalidate();
  }

  async function updateTaskText(taskId: string, newText: string) {
    const task = findTask(taskId);
    if(!task) return;
    await update({...task, description: newText});
    await revalidator.revalidate();
  }

  async function completeTask(taskId: string) {
    const task = findTask(taskId);
    if(!task) return;
    await update({...task, completed: !task.completed});
    await revalidator.revalidate();
  }

  async function addPriority(e: React.MouseEvent, taskId: string, priority: TPriority) {
    e.stopPropagation();
    const task = findTask(taskId);
    if(!task) return;
    await update({...task, priority: priority});
    await revalidator.revalidate();
  }

  return (
    <ProjectsTasksContext.Provider value={{
      saveNewProject: saveNewProject,
      addTask: addTask,
      updateTaskDetails: updateTaskDetails,
      reorderTasks: reorderTasks,
      deleteTask: deleteTask,
      deleteProjects: deleteProjects,
      updateTaskText: updateTaskText,
      completeTask: completeTask,
      addPriority: addPriority,
    }}>
      {children}
    </ProjectsTasksContext.Provider>
  );
};

export {ProjectsTasksContext};
export default ProjectsTasksProvider;
