import { getJsonServerBaseUrl } from '@/lib/jsonServerBaseUrl';

export interface ClinicalHistoryPayload {
  pet_id: string | number;
  usuario_id: string | number;
  perfil_autor: 'tutor' | 'veterinario';
  veterinario_id: string | number | null;
  tipo: string;
  descricao: string;
  data_evento: string;
}

export interface ClinicalDocumentPayload {
  pet_id: string | number;
  evento_medico_id: string | number;
  usuario_id: string | number;
  titulo: string;
  tipo_doc: string;
  arquivo_url: string;
  data_upload: string;
}

export async function getClinicalHistoryByPet(petId: string) {
  const base = getJsonServerBaseUrl();

  const response = await fetch(`${base}/eventos_medicos`);

  if (!response.ok) {
    throw new Error(`HTTP_${response.status}`);
  }

  const data = await response.json();

  return (Array.isArray(data) ? data : []).filter(
    (item) => String(item.pet_id) === String(petId),
  );
}


export async function getPetById(petId: string) {
  const base = getJsonServerBaseUrl();

  const response = await fetch(`${base}/pets/${encodeURIComponent(petId)}`);

  if (!response.ok) {
    throw new Error(`HTTP_${response.status}`);
  }

  return response.json();
}

export async function createClinicalHistory(data: ClinicalHistoryPayload) {
  const base = getJsonServerBaseUrl();

  const response = await fetch(`${base}/eventos_medicos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error(`HTTP_${response.status}`);
  }

  return response.json();
}

export async function createClinicalDocument(data: ClinicalDocumentPayload) {
  const base = getJsonServerBaseUrl();

  const response = await fetch(`${base}/documentos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error(`HTTP_${response.status}`);
  }

  return response.json();
}

export async function getDocumentsByEvent(eventId: string) {
  const base = getJsonServerBaseUrl();

  const response = await fetch(
    `${base}/documentos?evento_medico_id=${encodeURIComponent(eventId)}`,
  );

  if (!response.ok) {
    throw new Error(`HTTP_${response.status}`);
  }

  return response.json();
}