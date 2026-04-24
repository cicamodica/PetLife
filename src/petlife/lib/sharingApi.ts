import { getJsonServerBaseUrl } from '@/lib/jsonServerBaseUrl';

export type VeterinarianUser = {
  id: string | number;
  nome?: string;
  name?: string;
  email: string;
  perfil: 'tutor' | 'veterinario';
  telefone?: string;
  crmv?: string | null;
};

export type SharingRecord = {
  id: string | number;
  pet_id: string | number;
  tutor_id?: string | number;
  veterinario_id: string | number;
  data_compartilhamento: string;
};

export type AddressRecord = {
  id: string | number;
  usuario_id: string | number;
  tipo?: string;
  logradouro?: string;
  clinica_nome?: string;
  latitude?: number;
  longitude?: number;
};

export type PetRecord = {
  id: string | number;
  tutor_id: string | number;
  nome: string;
};

export async function getVeterinarians() {
  const base = getJsonServerBaseUrl();

  const response = await fetch(
    `${base}/users?perfil=${encodeURIComponent('veterinario')}`,
  );

  if (!response.ok) {
    throw new Error(`HTTP_${response.status}`);
  }

  return response.json() as Promise<VeterinarianUser[]>;
}

export async function getSharingsByPet(petId: string) {
  const base = getJsonServerBaseUrl();

  const response = await fetch(`${base}/compartilhamentos`);

  if (!response.ok) {
    throw new Error(`HTTP_${response.status}`);
  }

  const data = (await response.json()) as SharingRecord[];

  return (Array.isArray(data) ? data : []).filter(
    (item) => String(item.pet_id) === String(petId),
  );
}

export async function getSharingsByTutor(tutorId: string) {
  const base = getJsonServerBaseUrl();

  const response = await fetch(`${base}/compartilhamentos`);

  if (!response.ok) {
    throw new Error(`HTTP_${response.status}`);
  }

  const data = (await response.json()) as SharingRecord[];

  return (Array.isArray(data) ? data : []).filter(
    (item) => String(item.tutor_id) === String(tutorId),
  );
}

export async function getSharingByPetAndVet(petId: string, vetId: string) {
  const base = getJsonServerBaseUrl();

  const response = await fetch(`${base}/compartilhamentos`);

  if (!response.ok) {
    throw new Error(`HTTP_${response.status}`);
  }

  const data = (await response.json()) as SharingRecord[];

  return (Array.isArray(data) ? data : []).find(
    (item) =>
      String(item.pet_id) === String(petId) &&
      String(item.veterinario_id) === String(vetId),
  );
}

export async function createSharing(input: {
  pet_id: string | number;
  tutor_id?: string | number;
  veterinario_id: string | number;
}) {
  const base = getJsonServerBaseUrl();

  const response = await fetch(`${base}/compartilhamentos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      pet_id: String(input.pet_id),
      tutor_id: input.tutor_id ? String(input.tutor_id) : undefined,
      veterinario_id: String(input.veterinario_id),
      data_compartilhamento: new Date().toISOString(),
    }),
  });

  if (!response.ok) {
    throw new Error(`HTTP_${response.status}`);
  }

  return response.json();
}

export async function deleteSharing(sharingId: string) {
  const base = getJsonServerBaseUrl();

  const response = await fetch(
    `${base}/compartilhamentos/${encodeURIComponent(sharingId)}`,
    {
      method: 'DELETE',
    },
  );

  if (!response.ok) {
    throw new Error(`HTTP_${response.status}`);
  }

  return true;
}

export async function getAddresses() {
  const base = getJsonServerBaseUrl();

  const response = await fetch(`${base}/enderecos`);

  if (!response.ok) {
    throw new Error(`HTTP_${response.status}`);
  }

  return response.json() as Promise<AddressRecord[]>;
}

export async function getPetsByTutor(tutorId: string) {
  const base = getJsonServerBaseUrl();

  const response = await fetch(`${base}/pets`);

  if (!response.ok) {
    throw new Error(`HTTP_${response.status}`);
  }

  const data = (await response.json()) as PetRecord[];

  return (Array.isArray(data) ? data : []).filter(
    (item) => String(item.tutor_id) === String(tutorId),
  );
}