// Zentrale Stelle fuer alle Requests an das Express-Backend.

// Schickt body als JSON per POST an path und gibt die Response zurueck.
export function postJson(path: string, body: Record<string, unknown> = {}): Promise<Response> {
    return fetch(path, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
    });
}

// Wie postJson, haengt aber den Token des angemeldeten Benutzers an.
// Fuer alle Endpoints, die eine Anmeldung voraussetzen.
export function apiPost(path: string, body: Record<string, unknown> = {}): Promise<Response> {
    return postJson(path, { ...body, token: localStorage.getItem("token") });
}
