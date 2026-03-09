import axios from "axios";

// axios.defaults.headers.post['Content-Type'] = 'application/x-www-form-urlencoded';
export const API_BASE_URL = process.env.NEXT_PUBLIC_BASE_PATH;
export const APS_API_BASE_URL = "https://gss-aps-backend.portals.pixxel.dev/";

export const api = axios.create({
  baseURL: API_BASE_URL,
});

export const aps_api = axios.create({
  baseURL: APS_API_BASE_URL,
});
