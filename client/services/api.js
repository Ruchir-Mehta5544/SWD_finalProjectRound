const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

const request = async (path, options = {}) => {
    const headers = {
        ...(options.body instanceof FormData ? {} : {
            "Content-Type": "application/json"
        }),
        ...(options.headers || {})
    };

    let response;

    try {
        response = await fetch(`${API_URL}${path}`, {
            ...options,
            headers
        });
    } catch(err) {
        const error = new Error(
            `Cannot reach backend at ${API_URL}. Make sure the Express server is running.`
        );
        error.response = {
            status: 0,
            data: {
                message: error.message
            }
        };
        throw error;
    }

    const contentType = response.headers.get("content-type") || "";
    const data = contentType.includes("application/json")
        ? await response.json()
        : await response.text();

    if(!response.ok) {
        const error = new Error(data?.message || "Request failed");
        error.response = {
            status: response.status,
            data
        };
        throw error;
    }

    return {
        data
    };
};

const API = {
    get: (path, config = {}) => request(path, {
        method: "GET",
        headers: config.headers
    }),

    post: (path, body, config = {}) => request(path, {
        method: "POST",
        body: body instanceof FormData ? body : JSON.stringify(body || {}),
        headers: config.headers
    }),

    put: (path, body, config = {}) => request(path, {
        method: "PUT",
        body: JSON.stringify(body || {}),
        headers: config.headers
    }),

    delete: (path, config = {}) => request(path, {
        method: "DELETE",
        headers: config.headers
    })
};

export default API;
