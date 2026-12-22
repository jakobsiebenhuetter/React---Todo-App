
import './TaskList.css';
import Task from './Task';
import {AnimatePresence} from 'motion/react';
import { TTask } from '../types';

interface ITaskListProps {
    tasks: TTask[];
    projectId: string;
}

// Die Reihenfolge kommt unveraendert vom Server (ORDER BY id DESC).
export default function TaskList({tasks}: ITaskListProps) {
    return(
        <div id="task-list">
            <div className='w-full'>
                <ul>
                    {/* AnimatePresence umschliesst die ganze Liste (nicht das
                        einzelne Item) -- sonst laeuft die exit-Animation nie. */}
                    <AnimatePresence initial={false}>
                      {tasks && tasks.map((item) =>
                        <Task
                        key={item.uuid}
                        task={item}
                        />
                      )}
                    </AnimatePresence>
                </ul>
            </div>
        </div>
        );
    }
