const LOCAL_HOSTS = ["localhost", "127.0.0.1"];

export const API_BASE_URL = LOCAL_HOSTS.includes(location.hostname)
  ? "http://127.0.0.1:8000"
  : "https://octomind.onrender.com";
