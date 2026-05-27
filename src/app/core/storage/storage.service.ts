import { Injectable } from '@angular/core';

const KEYS = {
  TOKEN:     'authToken',
  USER_NAME: 'userName',
} as const;

@Injectable({ providedIn: 'root' })
export class StorageService {
  getToken(): string | null {
    return sessionStorage.getItem(KEYS.TOKEN);
  }

  setToken(token: string): void {
    sessionStorage.setItem(KEYS.TOKEN, token);
  }

  getUserName(): string | null {
    return sessionStorage.getItem(KEYS.USER_NAME);
  }

  setUserName(name: string): void {
    sessionStorage.setItem(KEYS.USER_NAME, name);
  }

  hasToken(): boolean {
    const token = this.getToken();
    return token !== null && token.trim() !== '';
  }

  clearAll(): void {
    sessionStorage.removeItem(KEYS.TOKEN);
    sessionStorage.removeItem(KEYS.USER_NAME);
  }
}
