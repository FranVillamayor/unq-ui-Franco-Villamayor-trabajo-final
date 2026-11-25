const API_BASE_URL = 'https://word-api-hmlg.vercel.app';

interface ValidateResponse {
  exists: boolean;
}

interface ApiErrorResponse {
  error: string;
}

/**
 * Valida si una palabra existe en el diccionario español.
 * @param word Palabra a validar (se normaliza a minúsculas y se trimea)
 * @returns true si existe, false si no
 * @throws Error si la API falla o responde algo inesperado
 */
export async function validateWord(word: string): Promise<boolean> {
  const normalized = word.trim().toLowerCase();

  if (!normalized) {
    throw new Error('La palabra no puede estar vacía');
  }

  const url = `${API_BASE_URL}/api/validate?word=${encodeURIComponent(normalized)}`;

  let response: Response;
  try {
    response = await fetch(url);
  } catch {
    // Error de red 
    throw new Error('No se pudo conectar con el servicio de validación');
  }

  if (response.status === 400) {
    const body = (await response.json()) as ApiErrorResponse;
    throw new Error(`Solicitud inválida: ${body.error}`);
  }

  if (!response.ok) {
    throw new Error(`Error inesperado del servidor (${response.status})`);
  }

  const data = (await response.json()) as ValidateResponse;

  if (typeof data.exists !== 'boolean') {
    throw new Error('Respuesta inesperada del servidor');
  }

  return data.exists;
}