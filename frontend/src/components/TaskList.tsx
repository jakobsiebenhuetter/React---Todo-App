
import './TaskList.css';
import {useContext, useRef, useState} from "react";
import {ProjectsTasksContext} from '../store/projects-tasks-context';
import Task from './Task';
import {AnimatePresence, Reorder} from 'motion/react';
import { TTask } from '../types';

interface ITaskListProps {
    tasks: TTask[];
    projectId: string;
}

// Bringt die Tasks vom Server in die beim Ziehen gewaehlte Reihenfolge.
function applyOrder(tasks: TTask[], order: string[]): TTask[] {
    const position = new Map(order.map((uuid, index) => [uuid, index]));
    return [...tasks].sort((a, b) => (position.get(a.uuid) ?? -1) - (position.get(b.uuid) ?? -1));
}

export default function TaskList({tasks}: ITaskListProps) {
  const ctx = useContext(ProjectsTasksContext);

  // Nur waehrend des Ziehens gesetzt: die Liste muss sofort reagieren, bevor
  // der Server antwortet. Sonst gilt die Reihenfolge vom Server (posindex).
  const [dragOrder, setDragOrder] = useState<string[] | null>(null);
  // Fuer onDragEnd: dort wird der letzte Stand gebraucht, nicht der vom Render
  const latestOrder = useRef<string[] | null>(null);

  const orderedTasks = dragOrder ? applyOrder(tasks || [], dragOrder) : (tasks || []);

  function handleReorder(reordered: TTask[]) {
    const uuids = reordered.map((task) => task.uuid);
    latestOrder.current = uuids;
    setDragOrder(uuids);
  }

  // Beim Loslassen speichern, danach gilt wieder die Reihenfolge vom Server.
  // Schlaegt das Speichern fehl, springt die Liste auf den alten Stand zurueck.
  async function handleDragEnd() {
    const uuids = latestOrder.current;
    if (!uuids) return;
    latestOrder.current = null;
    try {
      await ctx.reorderTasks(applyOrder(tasks || [], uuids));
    } finally {
      // Nicht zuruecksetzen, wenn inzwischen schon wieder gezogen wurde
      if (!latestOrder.current) {
        setDragOrder(null);
      }
    }
  }

    return(
        <div id="task-list">
            <div className='w-full'>
                <ul>
                  {
          /* Reorder.Group ist selbst das <ul>. AnimatePresence umschliesst die
             ganze Liste (nicht das einzelne Item) -- sonst laeuft die
             exit-Animation nie. */
          <Reorder.Group as="ul" axis="y" values={orderedTasks} onReorder={handleReorder}>
            <AnimatePresence initial={false}>
              {orderedTasks.map((item) =>
                <Task
                key={item.uuid}
                task={item}
                onDragEnd={handleDragEnd}
                />
              )}
            </AnimatePresence>
          </Reorder.Group>
                }
                </ul>
            </div>
        </div>
        );
    }
