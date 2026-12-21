import { redirect } from "react-router";
import { supabase } from "../lib/supabaseClient";

// jwt authentication functions

export async function jwtLogout() {
    localStorage.removeItem("token");
    redirect("/login");
}

export async function jwtSignUp(email: string, password: string) {
    const response = await fetch("/api/signup", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
    });
    const data = await response.json();
    localStorage.setItem("token", data.token);
    return data.token;
}



export async function jwtLogin(email: string, password: string) {
    const response = await fetch("/api/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
    });
    const data = await response.json();
    console.log(data);
    localStorage.setItem("token", data.token);
    return data.token;
}

//TODO - Auth Fixen
export async function isAuth() {

    let data;
    const jwtToken = localStorage.getItem("token");
    console.log("Checking auth with token:", jwtToken);

        const response = await fetch("/api/data", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ token: jwtToken })
        });
        console.log("Response status:", response);

        if(!response.ok) {
            console.log('Unauthorized');
            throw redirect("/login");
        }

        data = await response.json();
  
  
    return data;
}

// supabase authentication functions
export async function signIn(email: string, password: string) {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
}

export async function signUp(email: string, password: string) {
    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) throw error;
    // Ohne Session ist "Confirm email" im Supabase-Dashboard aktiv
    return { needsConfirmation: !data.session };
}

export async function signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
}

export async function getUserEmail(): Promise<string | undefined> {
    const { data } = await supabase.auth.getSession();
    return data.session?.user.email;
}

// Im Loader aufrufen: leitet ohne gueltige Session auf /login um
export async function requireAuth() {
    const { data } = await supabase.auth.getSession();
    if (!data.session) {
        throw redirect("/login");
    }
    return data.session;
}

// Fuer /login und /register: wer schon angemeldet ist, landet direkt in der App
export async function redirectIfAuthenticated() {
    const { data } = await supabase.auth.getSession();
    if (data.session) {
        throw redirect("/");
    }
    return null;
}
