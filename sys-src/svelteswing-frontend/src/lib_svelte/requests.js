export const BACKEND_DATA = {
  host: "http://localhost",
  endpoints: {
    login: "/api/loginUser",
    registration: "/api/registerUser"
  }
}

// API helper function
export const apiRequest = async (url, options = {}) => {
  try {
    const response = await fetch(url, {
      ...options,
      credentials: 'include',
      headers: {
        ...options.headers,
        'Content-Type': 'application/json',
      },
    });
    
    if (!response.ok) {
      throw new Error('API request failed');
    }

    return response.json();

  } catch (error) {
    throw error;
  }
};
