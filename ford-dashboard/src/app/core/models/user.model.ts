export interface User {
  id: number;
  nome: string;
  email: string;
}

export interface LoginRequest {
  nome: string;
  senha: string;
}
