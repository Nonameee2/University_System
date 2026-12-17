/**
 * Keeps the login data in the browser (localStorage).
 * It is a plain class (not an Angular service) so the HTTP interceptor can use it
 * without creating a circular dependency with HttpClient.
 */
export class TokenStorage {
  private static readonly TOKEN = 'token';
  private static readonly ROLE = 'role';
  private static readonly USERNAME = 'username';

  static save(token: string, role: string, username: string): void {
    localStorage.setItem(this.TOKEN, token);
    localStorage.setItem(this.ROLE, role);
    localStorage.setItem(this.USERNAME, username);
  }

  static getToken(): string | null {
    return localStorage.getItem(this.TOKEN);
  }

  static getRole(): string | null {
    return localStorage.getItem(this.ROLE);
  }

  static getUsername(): string | null {
    return localStorage.getItem(this.USERNAME);
  }

  static clear(): void {
    localStorage.removeItem(this.TOKEN);
    localStorage.removeItem(this.ROLE);
    localStorage.removeItem(this.USERNAME);
  }
}
