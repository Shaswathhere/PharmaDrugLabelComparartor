import axios from 'axios';

const API_BASE = 'http://localhost:5000/api';

export const compareLabels = async (fileA, fileB) => {
  const formData = new FormData();
  formData.append('labelA', fileA);
  formData.append('labelB', fileB);

  const response = await axios.post(`${API_BASE}/compare`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });

  return response.data;
};
