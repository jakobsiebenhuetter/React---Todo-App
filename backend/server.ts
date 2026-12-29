import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import {dbInit, getDb} from "./db/init.ts";
import type {TProject } from "./db/testdata.ts";
import { randomUUID } from "node:crypto";
const app = express();
const port = Number(process.env.PORT) || 3000;


dbInit();

function verifyToken(token: string) {
    
    if (!token) {
        return { 
            auth: false,
            user: null 
        };
    }

    const userId = jwt.verify(token, process.env.JWT_SECRET || "default_secret");
    console.log(userId);
    if(userId.sub) {
        const db = getDb();
        const user = db.prepare("SELECT * FROM users WHERE uuid = ?").get(userId.sub);
        console.log(user);
        return { 
            auth: true,
            user: user 
        };
    }
    return { 
            auth: false,
            user: null 
        };
}

async function login(email: string, password: string) {
const db = getDb();
    let sql = "SELECT * FROM users WHERE email = ?";
    let user = db.prepare(sql).get(email);
    if(user) {
        if(await bcrypt.compare(password, user.password)) {
            console.log("Password match");
            const JWT_SECRET = process.env.JWT_SECRET || "default_secret";
            const token = jwt.sign({ sub: user.uuid }, JWT_SECRET, { expiresIn: "5h" });
            return {
                authenticated: true,
                token: token
            };
        }
    } else {
        return {
            authenticated: false,
            token: null
        };
    }
}

async function signUp(email: string, password: string) {
    const db = getDb();
    let sql = "SELECT * FROM users WHERE email = ?";
    let user = db.prepare(sql).get(email);
    if(!user) {
        const hashedPassword = await bcrypt.hash(password, 10);
        const uuid = randomUUID();
        sql = "INSERT INTO users (uuid, email, password) VALUES (?, ?, ?)";
        db.prepare(sql).run(uuid, email, hashedPassword);
        user = db.prepare("SELECT * FROM users WHERE email = ?").get(email);
        const JWT_SECRET = process.env.JWT_SECRET || "default_secret";
        const token = jwt.sign({ sub: user.uuid}, JWT_SECRET, {expiresIn: "1h"});
        return token;
    }
}

function getTodos(userId: string) {
    const db = getDb();
    const todos = db.prepare("SELECT * FROM todos WHERE user_uuid = ? ORDER BY posindex ASC, id DESC").all(userId);
    console.log(todos);
    return todos;
}

export function getProjects(userid: string): TProject[] {
    return getDb().prepare("SELECT * FROM projects WHERE user_uuid = ?").all(userid) as TProject[];
}

app.use(express.json());

app.post("/api/signup", async (req, res) => {
    const { email, password } = req.body;
    console.log(email, password);
    const token = await signUp(email, password);
    res.json({ token });
});

app.post("/api/login", async (req, res) => {
    const { email, password } = req.body;
    const data = await login(email, password);
    res.json({ 
        token: data.token,
        authenticated: data.authenticated
     });
});

app.post("/api/data", (req, res) => {
    const {token} = req.body;
    const {auth, user} = verifyToken(token);
    const userId = user.uuid;

    if(!auth) {
        return res.status(401).json({ error: "Unauthorized" });
    }

    res.json({
        tasks: getTodos(userId),
        projects: getProjects(userId)
    });
});

app.post("/api/save/Task", (req, res) => {
    const { uuid, title, description, completed, priority, dueDate, link, posindex, project, token } = req.body;
    const {auth, user} = verifyToken(token);

    if(!auth) {
        return res.status(401).json({ error: "Unauthorized" });
    }
    
    const db = getDb();
    const result = db.prepare("INSERT INTO todos (uuid, title, description, completed, priority, due_date, link, posindex, project_uuid, user_uuid) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)").run(uuid, title, description, completed, priority, dueDate, link, posindex, project, user.uuid);
    res.json({ success: result.changes > 0 });
});

app.post("/api/save/Project", (req, res) => {
    const { uuid, title, description, token } = req.body;
    const {auth, user} = verifyToken(token);
    const userId = user.uuid;

    if(!auth) {
        return res.status(401).json({ error: "Unauthorized" });
    }

    const db = getDb();
    const result = db.prepare("INSERT INTO projects (uuid, title, description, user_uuid) VALUES (?, ?, ?, ?)").run(uuid, title, description, userId);
    res.json({ success: result.changes > 0 });
});

app.post("/api/delete/Task", (req, res) => {
    const { uuid, token } = req.body;
    const {auth, user} = verifyToken(token);

    if(!auth) {
        return res.status(401).json({ error: "Unauthorized" });
    }

    const db = getDb();
    const result = db.prepare("DELETE FROM todos WHERE uuid = ? AND user_uuid = ?").run(uuid, user.uuid);
    res.json({ success: result.changes > 0 });
})

app.post("/api/delete/Project", (req, res) => {
    const { uuid, token } = req.body;
    const {auth, user} = verifyToken(token);

    if(!auth) {
        return res.status(401).json({ error: "Unauthorized" });
    }

    const db = getDb();
    const result = db.prepare("DELETE FROM projects WHERE uuid = ? AND user_uuid = ?").run(uuid, user.uuid);
    if(result.changes === 0) {
        return res.status(404).json({ error: "Project not found or not authorized" });
    }
    
    // const tasks = db.prepare("DELETE FROM todos WHERE project_uuid = ? AND user_uuid = ?").run(uuid, user.uuid);
    // if(tasks.changes > 0) {
    //     //...
    // }
    
    res.json({ success: result.changes > 0 });
});

app.post("/api/update/Task", (req, res) => {
    const {uuid, title, description, completed, priority, dueDate, token} = req.body;
    const {auth, user} = verifyToken(token);

    if(!auth) {
        return res.status(401).json({ error: "Unauthorized" });
    }

    const db = getDb();
    const result = db.prepare("UPDATE todos SET title = ?, description = ?, completed = ?, priority = ?, due_date = ? WHERE uuid = ? AND user_uuid = ?").run(title, description, completed, priority, dueDate, uuid, user.uuid);
    res.json({ success: result.changes > 0 });
});

// Speichert die Reihenfolge einer Liste nach Drag & Drop.
// positions: [{ uuid, posindex }]
app.post("/api/update/positions", (req, res) => {
    const { positions, token } = req.body;
    const {auth, user} = verifyToken(token);

    if(!auth) {
        return res.status(401).json({ error: "Unauthorized" });
    }

    if(!Array.isArray(positions)) {
        return res.status(400).json({ error: "positions must be an array" });
    }

    const db = getDb();
    const stmt = db.prepare("UPDATE todos SET posindex = ? WHERE uuid = ? AND user_uuid = ?");
    for (const item of positions) {
        stmt.run(item.posindex, item.uuid, user.uuid);
    }
    res.json({ success: true });
});

app.post("/api/update/Project", (req, res) => {
    const {uuid, title, description, token} = req.body;
    const {auth, user} = verifyToken(token);

    if(!auth) {
        return res.status(401).json({ error: "Unauthorized" });
    }

    const db = getDb();
    const result = db.prepare("UPDATE projects SET title = ?, description = ? WHERE uuid = ? AND user_uuid = ?").run(title, description, uuid, user.uuid);
    res.json({ success: result.changes > 0 });
});

app.post("/api/get/task", (req, res) => {
    const { uuid, token } = req.body;
    const {auth, user} = verifyToken(token);

    if(!auth) {
        return res.status(401).json({ error: "Unauthorized" });
    }

    const db = getDb();
    const task = db.prepare("SELECT * FROM todos WHERE uuid = ? AND user_uuid = ?").get(uuid, user.uuid);
    res.json({ task });
})

app.post("/api/get/project", (req, res) => {
    const { uuid, token } = req.body;
    const {auth, user} = verifyToken(token);

    if(!auth) {
        return res.status(401).json({ error: "Unauthorized" });
    }

    const db = getDb();
   
    const project = db.prepare("SELECT * FROM projects WHERE uuid = ? AND user_uuid = ?").get(uuid, user.uuid);

    if(!project) {
        return res.status(404).json({ error: "Project not found" });
    }

    const todos = db.prepare("SELECT * FROM todos WHERE project_uuid = ? ORDER BY posindex ASC, id DESC").all(uuid);

    res.json({ project: { ...project, todos } });
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
