import { getJsonServerBaseUrl } from "@/lib/jsonServerBaseUrl";

interface deleteUserRes {
  id: string;
  tutor_id: string;
}

export const deleteUser = async (
  handleDeleteUser: () => void,
  id?: string,
): Promise<void> => {
  const base = getJsonServerBaseUrl();

  const baseEndpoints = "enderecos"; // usuario_id
  const tutorEndpoint = ["pets", "contatos_referencia"]; // tutor_id
  const petsEndpoints = [
    "compartilhamentos",
    "vacinas",
    "tratamentos",
    "documentos",
    "eventos_medicos",
    "diario_pet",
    "eventos_rotina",
  ]; // pet_id
  const tratamentosEndpoints = "doses_administradas"; //tratamento_id

  try {
    const getEndereçoRes = await fetch(
      `${base}/${baseEndpoints}?usuario_id=${id}`,
    );
    const endereço = await getEndereçoRes.json();
    const endereçoId = endereço[0].id;
    fetch(`${base}/${baseEndpoints}/${endereçoId}`, {
      method: "DELETE",
    });
  } catch (error) {
    console.error("deleteUser >>>>>", error);
  }

  const deleteAllResourceByIds = (endpoint: string, ids: string[]) => {
    Promise.all(
      ids.map((id) => {
        fetch(`${base}/${endpoint}/${id}`, {
          method: "DELETE",
        });
      }),
    );
  };

  const deleteAllTratamentoResources = (tratamentosIds: string[]) => {
    Promise.all(
      tratamentosIds.map(async (tratamentoId) => {
        const res = await fetch(
          `${base}/${tratamentosEndpoints}?tratamento_id=${tratamentoId}`,
        );
        const data = (await res.json()) as deleteUserRes[];
        const ids = data.map((item) => item.id);
        deleteAllResourceByIds(tratamentosEndpoints, ids);
      }),
    );
  };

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

  Promise.all(
    tutorEndpoint.map(async (endpoint) => {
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
      handleDeleteUser();
    })
    .catch((error) => {
      console.error("deleteUser >>>>>", error);
    });
};
