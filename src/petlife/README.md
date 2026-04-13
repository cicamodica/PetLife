# PetLife (Expo / React Native)

App mobile (e web) do projeto, com rotas em [Expo Router](https://docs.expo.dev/router/introduction/). A API de desenvolvimento é um **json-server** que lê o arquivo JSON em `src/server/db.json` (na raiz do repositório, um nível acima desta pasta).

## Pré-requisitos

- Node.js (versão compatível com o Expo SDK do `package.json`)
- npm
- Para dispositivo físico: Expo Go ou build de desenvolvimento; conta Expo opcional para tunnel

## Instalação

Na pasta deste app:

```bash
cd src/petlife
npm install
```

## 1. Subir o json-server (API fake)

O app espera a API na porta **3000** (veja `lib/jsonServerBaseUrl.ts`). Em outro terminal, ainda em `src/petlife`:

```bash
npx json-server ../server/db.json --port 3000
```

Confirme no terminal algo como `http://localhost:3000`. O servidor recarrega quando `db.json` muda.

### Onde o app aponta

| Ambiente | URL padrão |
|----------|------------|
| Web e simulador iOS | `http://localhost:8081` |
| Emulador Android | `http://10.0.2.2:8081` (mapeia para o `localhost` da sua máquina) |

**Dispositivo físico (celular na mesma rede Wi‑Fi):** defina a URL do seu computador, por exemplo:

```bash
EXPO_PUBLIC_JSON_SERVER_URL=http://192.168.0.10:8081 npx expo start
```

Substitua pelo IP local da máquina que está rodando o json-server. Sem isso, o app não alcança `localhost` do celular.

## 2. Subir o app (React Native / Expo)

Com o json-server já rodando:

```bash
cd src/petlife
npm run start
```

Ou:

```bash
npx expo start
```

No terminal, escolha:

- **a** — Android emulador  
- **i** — simulador iOS  
- **w** — navegador (web)  
- Leia o QR code com **Expo Go** no aparelho físico  

Outros scripts úteis:

```bash
npm run android   # build/run nativo Android (requer ambiente configurado)
npm run ios       # build/run nativo iOS (macOS)
npm run web       # Expo na web
npm run lint      # ESLint (Expo)
```

## Dados de exemplo

Usuários iniciais estão em `src/server/db.json` (por exemplo e-mails e senhas de tutor/veterinário de teste). Ajuste esse arquivo conforme necessário; o json-server persiste alterações no mesmo JSON.

## Estrutura rápida

- `app/` — telas e rotas (Expo Router)
- `components/` — UI reutilizável
- `lib/` — clientes de API, utilitários (inclui `getJsonServerBaseUrl`)
- `../server/db.json` — banco fake REST para desenvolvimento

## Referências

- [Documentação Expo](https://docs.expo.dev/)
- [JSON Server](https://github.com/typicode/json-server) (v1 beta usada como dependência)
