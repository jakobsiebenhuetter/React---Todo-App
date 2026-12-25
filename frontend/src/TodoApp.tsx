import './App.css';
import AddTask from "./components/AddTask.tsx";
import TaskList from "./components/TaskList.tsx";
import Title from './components/title/Title.tsx';
import {useContext} from 'react';
import {useRouteLoaderData} from 'react-router';
import type {TLayoutLoaderData} from './types';
import {ProjectsTasksContext} from './store/projects-tasks-context';

/**
 * //TODO - Projekt muss man bearbeiten können
 * //TODO - Sidebar erstellen als Menu auf der rechten Seite mit einem Ein und ausklappbaren Bereich
 * //FIXME - Frontend braucht etwas zu lange wenn ein Task neu hinzugefügt wird
 * //TODO - Bearbeiten beim TaskDetail wird die Prioritätenliste nicht so upgedatet wie der Rest -> Speicher Button wird nicht getriggert
 * //TODO - Authentifizierung secret noch als env konfigurieren, derzeit ist es auf github sichtbar
 * //TODO - Demo zum ausprobieren einbauen
 * //TODO - Rotierende refresh Tokens verwendet, um die Authentifizierung aufrechtzuerhalten.
 * //TODO - Priorität bearbeiten und löschen in Taskdetail fehlt noch
 * //TODO - Ein gscheites Icon erstellen
 * //TODO - Nicht alle Tasks im Frontend erst filtern, sondern direkt aus der Datenbank abfragen
 * //TODO - Cleanen, Korrekturen wie Priorität auch auf TaskDetailpage zeigen und bearbeiten können und diesen Patch dann frei geben
 * //TODO - Redux Toolkit später eventuell einbauen
 * //TODO - Etwas mehr Animationen einbauen
 * //TODO - Multiselect aktivieren
 * //NOTE - Es wird ein Optimistic UI Ansatz nur im third-v-freeForOptimisticUI branch zum testen verwendet, d.h. Änderungen werden sofort in der UI angezeigt, bevor sie tatsächlich in der Datenbank gespeichert sind.
 * //NOTE - mit dem main branch wird stattdessen der Ansatz verfolgt, Änderungen erst nach erfolgreichem Speichern in der Datenbank anzuzeigen.
 */

export default function TodoApp() {
  const data = useContext(ProjectsTasksContext);
  const { tasks } = useRouteLoaderData("root") as TLayoutLoaderData;
  const activeTasks = tasks.filter(task => !task.completed);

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

