const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function request(method, path, body, params) {
    let url = `${BASE_URL}${path}`;
    if (params) {
        const qs = new URLSearchParams(
            Object.fromEntries(Object.entries(params).filter(([, v]) => v != null && v !== ''))
        ).toString();
        if (qs) url += `?${qs}`;
    }

    const opts = {
        method,
        headers: { 'Content-Type': 'application/json' },
    };
    if (body != null) opts.body = JSON.stringify(body);

    const res = await fetch(url, opts);

    if (res.status === 204) return null;

    const data = await res.json().catch(() => null);

    if (!res.ok) {
        const err = new Error(data?.error || data?.message || `HTTP ${res.status}`);
        err.status = res.status;
        err.data = data;
        throw err;
    }

    return data;
}

export const api = {
    get: (path, params) => request('GET', path, null, params),
    post: (path, body) => request('POST', path, body),
    put: (path, body) => request('PUT', path, body),
    delete: (path) => request('DELETE', path),
};

export default api;
