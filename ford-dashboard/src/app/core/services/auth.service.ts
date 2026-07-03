import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { LoginRequest, User } from '../models/user.model';

const STORAGE_KEY = 'ford_dashboard_user';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private http: HttpClient) {}

  /**
   * Autentica o usuário no back-end (POST /login).
   * Em caso de sucesso, persiste o usuário logado no localStorage.
   */
  login(credentials: LoginRequest): Observable<User> {
    return this.http
      .post<User>(`${environment.apiUrl}/login`, credentials)
      .pipe(
        tap((user) => this.setLoggedUser(user))
      );
  }

  logout(): void {
    localStorage.removeItem(STORAGE_KEY);
  }

  isLoggedIn(): boolean {
    return !!this.getLoggedUser();
  }

  getLoggedUser(): User | null {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) as User : null;
  }

  private setLoggedUser(user: User): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  }
}
