import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { AuthRequest, AuthResponse } from '../models/auth.model';
import { TokenStorage } from './token-storage';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly apiUrl = environment.apiUrl + '/auth';

  constructor(private http: HttpClient, private router: Router) {}

  login(request: AuthRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(this.apiUrl + '/login', request).pipe(
      // tap runs when the login succeeds: we save the token for the next requests
      tap(response => TokenStorage.save(response.token, response.role, request.username))
    );
  }

  register(request: AuthRequest): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(this.apiUrl + '/register', request);
  }

  logout(): void {
    TokenStorage.clear();
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    return TokenStorage.getToken() !== null;
  }

  isAdmin(): boolean {
    return TokenStorage.getRole() === 'ADMIN';
  }

  getRole(): string | null {
    return TokenStorage.getRole();
  }

  getUsername(): string | null {
    return TokenStorage.getUsername();
  }
}
