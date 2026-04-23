import { getJsonServerBaseUrl } from "@/lib/jsonServerBaseUrl";

export type JsonVacinaPayload = {
  pet_id: string | number;
  veterinario_id?: string | number | null;
  nome_vacina: string;
  data_aplicacao: string; 
  data_reforco?: string | null;
  alerta_reforco?: boolean;
};

export type JsonVacinaResponse = JsonVacinaPayload & {
  id: string | number;
};


export async function createVaccine(data: JsonVacinaPayload): Promise<JsonVacinaResponse> {
  const base = getJsonServerBaseUrl();
  console.log("Enviando dados para:", `${base}/vacinas`);
  
  //  POST para a rota /vacinas
  const res = await fetch(`${base}/vacinas`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error(`Erro ao cadastrar vacina: HTTP ${res.status}`);
  }

  
  return res.json() as Promise<JsonVacinaResponse>;
}