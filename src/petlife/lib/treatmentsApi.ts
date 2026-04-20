
const BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000';

export interface TreatmentPayload {
  pet_id: string | number;
  veterinario_id: string | number | null;
  medicamento: string;
  dose: string;
  frequencia_horas: string; 
  data_inicio: string; 
  data_fim: string | null;
  ativo: boolean;
}


export async function getTreatmentsByPet(petId: string) {
  const response = await fetch(`${BASE_URL}/tratamentos?pet_id=${petId}`);
  if (!response.ok) throw new Error('Erro ao buscar tratamentos');
  return response.json();
}


export async function createTreatment(data: TreatmentPayload) {
  const response = await fetch(`${BASE_URL}/tratamentos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error('Erro ao salvar tratamento');
  return response.json();
}