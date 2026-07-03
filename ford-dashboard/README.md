# FORD Dashboard — Sprint 7 (Angular + TypeScript)

Projeto desenvolvido para o Desafio Sprint 07 (Angular 2), simulando um dashboard
de gestão de veículos para a empresa FORD, consumindo a API REST fornecida pelo
professor (`api/Api-Sprint7-main`).

## ⚠️ Observação importante sobre a API

O PDF do desafio menciona que os dados ficam em `http://localhost:3000`, mas o
código real da API (`api.js`) sobe o servidor na porta **3001** e expõe:

- `POST /login` — body `{ nome, senha }`
- `GET /vehicles` — retorna `{ vehicles: [...] }`
- `POST /vehicleData` — body `{ vin }`

O front-end aqui foi construído de acordo com o **código real** da API
(`environment.apiUrl = 'http://localhost:3001'`). Se o professor disponibilizar
uma versão que realmente roda na porta 3000, basta ajustar
`src/environments/environment.ts`.

O `package.json` da API não estava no ZIP original — foi criado um em
`api/Api-Sprint7-main/package.json` para permitir `npm install` e `npm start`.

## Estrutura do projeto Angular

```
src/app/
├── core/
│   ├── models/         -> interfaces TypeScript (User, Vehicle, VehicleData)
│   ├── services/        -> AuthService, VehicleService (HttpClient)
│   └── guards/           -> AuthGuard (protege /home e /dashboard)
├── login/                -> Ação 1: tela de login
├── home/                 -> Ação 2: tela inicial (boas-vindas, logout, link p/ dashboard)
└── dashboard/            -> Ação 3: dashboard (busca por modelo, cards, tabela por VIN)
```

Cada tela é um módulo Angular próprio (lazy-loaded via `loadChildren`), com seu
próprio `RoutingModule`, `Component`, template e estilos — atendendo ao
requisito de uso de **modules, components e services**.

### Recursos utilizados (conforme critérios de avaliação)

- **TypeScript**: interfaces (`User`, `Vehicle`, `VehicleData`), tipagem estrita.
- **Bootstrap 5**: layout, cards, tabelas, formulários, badges.
- **Diretivas Angular**: `ngModel` (formulários de login e busca), `ngIf`
  (mensagens de erro, loading, condicionais) e `ngFor` (lista de sugestões e
  linhas da tabela).
- **RxJS**: `map`, `pluck`, `debounceTime`, `filter` e `distinctUntilChanged`
  usados em `VehicleService.getVehicles()` (pluck) e nos pipelines reativos de
  busca do `DashboardComponent` (busca por modelo e busca por VIN).
- **AuthGuard**: protege as rotas `/home` e `/dashboard`, redirecionando para
  `/login` quando não há usuário autenticado.

## Como executar

### 1. Subir a API (back-end)

```bash
cd api/Api-Sprint7-main
npm install
npm start
```

A API sobe em `http://localhost:3001`.

### 2. Subir o front-end Angular

Em outro terminal, na raiz do projeto Angular:

```bash
npm install
npm start
```

Isso instala as dependências (Angular CLI 16, Bootstrap, RxJS) e roda
`ng serve`. Acesse `http://localhost:4200/login`.

### 3. Login de teste

- Usuário: `admin`
- Senha: `123456`

### 4. VIN de exemplo para a tabela do Dashboard

- `2FRHDUYS2Y63NHD22454`
- `2RFAASDY54E4HDU34874`
- `2FRHDUYS2Y63NHD22455`
- `2RFAASDY54E4HDU34875`
- `2FRHDUYS2Y63NHD22654`
- `2FRHDUYS2Y63NHD22854`
