import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../core/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  nome = '';
  senha = '';
  lembrarLogin = false;
  mostrarSenha = false;
  carregando = false;
  erro: string | null = null;

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit(): void {
    this.erro = null;

    if (!this.nome || !this.senha) {
      this.erro = 'Informe usuário e senha para continuar.';
      return;
    }

    this.carregando = true;

    this.authService.login({ nome: this.nome, senha: this.senha }).subscribe({
      next: () => {
        this.carregando = false;
        this.router.navigate(['/home']);
      },
      error: (err) => {
        this.carregando = false;
        this.erro = err?.error?.message ?? 'Não foi possível efetuar o login.';
      }
    });
  }

  toggleMostrarSenha(): void {
    this.mostrarSenha = !this.mostrarSenha;
  }
}
