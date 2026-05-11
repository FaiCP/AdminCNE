import { TestBed } from '@angular/core/testing';
import { StorageService } from './storage.service';

describe('StorageService', () => {
  let service: StorageService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StorageService);
    sessionStorage.clear();
  });

  afterEach(() => {
    sessionStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should store and retrieve a token', () => {
    service.setToken('abc123');
    expect(service.getToken()).toBe('abc123');
  });

  it('should return null when no token is set', () => {
    expect(service.getToken()).toBeNull();
  });

  it('should store and retrieve a user name', () => {
    service.setUserName('John Doe');
    expect(service.getUserName()).toBe('John Doe');
  });

  it('should return null when no user name is set', () => {
    expect(service.getUserName()).toBeNull();
  });

  it('hasToken should return true when token exists and is non-empty', () => {
    service.setToken('valid-token');
    expect(service.hasToken()).toBeTrue();
  });

  it('hasToken should return false when no token is set', () => {
    expect(service.hasToken()).toBeFalse();
  });

  it('hasToken should return false when token is empty string', () => {
    sessionStorage.setItem('authToken', '   ');
    expect(service.hasToken()).toBeFalse();
  });

  it('clearAll should remove token and user name', () => {
    service.setToken('my-token');
    service.setUserName('Alice');
    service.clearAll();
    expect(service.getToken()).toBeNull();
    expect(service.getUserName()).toBeNull();
  });

  it('setToken should overwrite previous token', () => {
    service.setToken('first');
    service.setToken('second');
    expect(service.getToken()).toBe('second');
  });
});