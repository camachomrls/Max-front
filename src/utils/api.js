const API_BASE_URL = import.meta.env.VITE_API_URL || '';

export const apiFetch = async (endpoint, options = {}) => {
  const token = localStorage.getItem('biopsyche_token');
  
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers
    });

    if (response.status === 401) {
      console.warn("Token expirado o inválido. Cerrando sesión...");
      localStorage.removeItem('biopsyche_user');
      localStorage.removeItem('biopsyche_userType');
      localStorage.removeItem('biopsyche_token');
      localStorage.removeItem('biopsyche_paciente_id');
      localStorage.removeItem('biopsyche_familiar_paciente_id');
      
      // Forzar redirección al login
      window.location.href = '/';
      throw new Error("No autorizado");
    }

    return response;
  } catch (error) {
    throw error;
  }
};

export default apiFetch;
