import { getJsonServerBaseUrl } from "@/lib/jsonServerBaseUrl";

interface deleteUserRes {
  id: string;
  tutor_id: string;
}

export const deleteUser = async (
  callback: () => void,
  id?: string,
): Promise<void> => {
  const base = getJsonServerBaseUrl();

  const baseEndpoint = "enderecos"; // recursos identificados pelo usuario_id
  // deleta endereço identificado pelo usuario_id
  try {
    const getEndereçoRes = await fetch(
      `${base}/${baseEndpoint}?usuario_id=${id}`,
    );
    const endereço = await getEndereçoRes.json();
    const endereçoId = endereço[0].id;
    fetch(`${base}/${baseEndpoint}/${endereçoId}`, {
      method: "DELETE",
    });
  } catch (error) {
    console.error("deleteUser >>>>>", error);
  }

  // itera por um array de ids e deleta os recursos pelo endpoint
  const deleteAllResourceByIds = (endpoint: string, ids: string[]) => {
    Promise.all(
      ids.map((id) => {
        fetch(`${base}/${endpoint}/${id}`, {
          method: "DELETE",
        });
      }),
    );
  };

  // deleta recursos identificados pelo tratamento_id
  const tratamentosEndpoint = "doses_administradas"; // recursos identificados pelo tratamento_id
  const deleteAllTratamentoResources = (tratamentosIds: string[]) => {
    Promise.all(
      tratamentosIds.map(async (tratamentoId) => {
        const res = await fetch(
          `${base}/${tratamentosEndpoint}?tratamento_id=${tratamentoId}`,
        );
        const data = (await res.json()) as deleteUserRes[];
        const ids = data.map((item) => item.id);
        deleteAllResourceByIds(tratamentosEndpoint, ids);
      }),
    );
  };

  // deleta recursos identificados pelo pet_id, e chama a function acima
  const petsEndpoints = [
    "compartilhamentos",
    "vacinas",
    "tratamentos",
    "documentos",
    "eventos_medicos",
    "diario_pet",
    "eventos_rotina",
  ]; // recursos identificados pelo pet_id
  const deleteAllPetsResources = (petsIds: string[]) => {
    petsIds.map((petId) => {
      Promise.all(
        petsEndpoints.map(async (endpoint) => {
          const res = await fetch(`${base}/${endpoint}?pet_id=${petId}`);
          const data = (await res.json()) as deleteUserRes[];
          const ids = data.map((item) => item.id);
          if (endpoint === "tratamentos") {
            deleteAllTratamentoResources(ids);
          }
          deleteAllResourceByIds(endpoint, ids);
        }),
      );
    });
  };

  // deleta recursos identificados pelo tutor_id, chama a function acima e então deleta o user e chama o callback
  const tutorEndpoints = ["pets", "contatos_referencia"]; // recursos identificados pelo tutor_id
  Promise.all(
    tutorEndpoints.map(async (endpoint) => {
      const res = await fetch(`${base}/${endpoint}?tutor_id=${id}`);
      const data = (await res.json()) as deleteUserRes[];
      const ids = data.map((item) => item.id);
      deleteAllResourceByIds(endpoint, ids);
      if (endpoint === "pets") {
        deleteAllPetsResources(ids);
      }
    }),
  )
    .then(() => {
      fetch(`${base}/users/${id}`, {
        method: "DELETE",
      });
    })
    .then(() => {
      callback();
    })
    .catch((error) => {
      console.error("deleteUser >>>>>", error);
    });
};
