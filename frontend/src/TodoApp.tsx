import './App.css';
import AddTask from "./components/AddTask.tsx";
import TaskList from "./components/TaskList.tsx";
import Title from './components/title/Title.tsx';
import {useContext} from 'react';
import {ProjectsTasksContext} from './store/projects-tasks-context';

/**
 * //TODO - Authentifizierung stabil und sicher bauen, JOINS für userspezifisches bauen
 * und genenrell die Struktur umbauen, nur Todos und Projekte in einem Rutsch holen statt doppelt aufrufen
 * dann, eine richtige Message anzeigen, wenn man nicht berechtigt ist, bzw. sofort an die Login Seite weiterleiten
 * 
 * //TODO - Auf die Umstellung von supabase auth zu einer eigenen jwt auth, wird der Token im localstorage, statt als cookie gespeichert
 *  aufgrund dessen, dass das Frontend auf einer anderen Domain läuft, können Cookies nicht oder nur schwer verwendet werden und der Token muss im localStorage gespeichert werden.
 *  -> Zusätzlich werden rotierende refresh Tokens verwendet, um die Authentifizierung aufrechtzuerhalten.
 * //TODO - Priorität bearbeiten und löschen in Taskdetail fehlt noch
 * //TODO - Man muss Projekte bearbeiten können
 * //TODO - Ein gscheites Icon erstellen
 * //TODO - Nicht alle Tasks im Frontend erst filtern, sondern direkt aus der Datenbank abfragen
 * //TODO - Cleanen, Korrekturen wie Priorität auch auf TaskDetailpage zeigen und bearbeiten können und diesen Patch dann frei geben
 * //TODO - Redux Toolkit später eventuell einbauen
 * //TODO - Etwas mehr Animationen einbauen
 * //TODO - Multiselect aktivieren
 * //NOTE - Es wird ein Optimistic UI Ansatz verwendet, d.h. Änderungen werden sofort in der UI angezeigt, bevor sie tatsächlich in der Datenbank gespeichert sind.
 */

export default function TodoApp() {
  const data = useContext(ProjectsTasksContext);
  const activeTasks = data?.tasks?.filter(task => !task.completed) || [];

  return (
    <>
      <main className="hero w-full max-w-2xl mx-auto px-4 py-6 sm:px-6">
        <Title text="Aufgabenliste - Allgemein"></Title>
        <AddTask addTask={data.addTask} projectId={''} />
        <TaskList tasks={activeTasks.filter(task => !task.project)} projectId={''} />
      </main>
    </>
  );
}

