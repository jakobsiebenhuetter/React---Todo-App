export type TPriority = "none" | "low" | "medium" | "high";

export type TTask = {
    uuid: string,
    title: string,
    description: string,
    completed: boolean,
    createdat: Date,
    dueDate?: Date,
    updating: boolean,
    priority: TPriority
    link: string,
    posindex: number,
    project: string,
}

export type TProject = {
    uuid: string,
    title: string,
    description: string,
    createdat: Date,
    // nur gefuellt, wenn das Projekt einzeln ueber /api/get/project geladen wurde
    todos?: TTask[],
}

// Daten des Layout-Loaders (Route-id "root"), per useRouteLoaderData("root") lesbar
export type TLayoutLoaderData = {
    tasks: TTask[],
    projects: TProject[],
}

export type TSortBy = "date" | "priority";