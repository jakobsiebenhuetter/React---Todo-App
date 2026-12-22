import { redirect } from "react-router";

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
