import axios from "axios";

const API_BASE = "https://syedsahiralii-forest-fire-api.hf.space";

export async function predictVideo(file, onUploadProgress) {
  const formData = new FormData();
  formData.append("file", file);

  const response = await axios.post(`${API_BASE}/predict`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
    onUploadProgress,
  });

  return response.data;
}

export async function checkHealth() {
  const response = await axios.get(`${API_BASE}/health`);
  return response.data;
}
