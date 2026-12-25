import { useRef, useState } from "react";
import { useNavigate } from "react-router";
import { TProject } from "@/types";
import Button from "./Button";

interface IProjectFormProps {
    handler: (project: TProject) => Promise<void> | void;
    title?: string;
    description?: string;
}

const labelClass = "mb-1.5 block font-mono text-xs font-bold tracking-wide text-slate-500 uppercase";
const fieldClass = "w-full rounded-md border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-800 focus:outline-2 focus:-outline-offset-1 focus:outline-emerald-500";

export default function ProjectForm({ handler, title, description }: IProjectFormProps) {
    const navigate = useNavigate();
    const titleinput = useRef<HTMLInputElement>(null);
    const descriptioninput = useRef<HTMLTextAreaElement>(null);
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        const titleValue = titleinput.current?.value.trim() || '';
        if (!titleValue) {
            setError('Bitte gib einen Titel ein.');
            titleinput.current?.focus();
            return;
        }

        const uuid = crypto.randomUUID();
        const newProject: TProject = {
            uuid: uuid,
            title: titleValue,
            description: descriptioninput.current?.value.trim() || '',
            createdat: new Date(),
        };

        setError('');
        setSubmitting(true);
        try {
            await handler(newProject);
            navigate(`/project/${uuid}`);
        } catch {
            setError('Das Projekt konnte nicht gespeichert werden. Bitte versuche es erneut.');
            setSubmitting(false);
        }
    }

    return (
        <form onSubmit={handleSubmit} noValidate className="space-y-5 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <div>
                <label htmlFor="projectName" className={labelClass}>Titel</label>
                <input
                    ref={titleinput}
                    defaultValue={title}
                    type="text"
                    id="projectName"
                    name="projectName"
                    autoFocus
                    maxLength={80}
                    placeholder="z. B. Wohnungsumzug"
                    aria-invalid={error ? true : undefined}
                    aria-describedby={error ? "projectFormError" : undefined}
                    className={`${fieldClass} min-h-10`}
                />
            </div>

            <div>
                <label htmlFor="projectDescription" className={labelClass}>
                    Beschreibung <span className="font-normal normal-case text-slate-400">(optional)</span>
                </label>
                <textarea
                    ref={descriptioninput}
                    defaultValue={description}
                    id="projectDescription"
                    name="projectDescription"
                    rows={3}
                    placeholder="Worum geht es in diesem Projekt?"
                    className={`${fieldClass} resize-y`}
                />
            </div>

            {error && (
                <p id="projectFormError" role="alert" className="rounded-md bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</p>
            )}

            <div className="flex justify-end gap-3 border-t border-slate-200 pt-4">
                <Button
                    type="button"
                    variant="secondary"
                    onClick={() => navigate(-1)}
                    className="min-h-10 rounded-md px-4 text-sm font-medium">
                    Abbrechen
                </Button>
                <Button
                    type="submit"
                    variant={submitting ? "disabled" : "primary"}
                    disabled={submitting}
                    className="min-h-10 rounded-md px-4 text-sm font-bold shadow-sm">
                    {submitting ? "Wird angelegt…" : "Projekt anlegen"}
                </Button>
            </div>
        </form>
    );
}
