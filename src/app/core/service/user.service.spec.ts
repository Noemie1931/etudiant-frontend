import { TestBed } from '@angular/core/testing';
import { UserService } from './user.service';
import { provideHttpClient, HttpClient } from '@angular/common/http';
import { Register } from '../models/Register';
import { LoginRequest } from '../models/LoginRequest';

describe('UserService', () => {
  let service: UserService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient()]
    });
    service = TestBed.inject(UserService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should call register endpoint', () => {
    const httpClient = TestBed.inject(HttpClient);
    const postSpy = jest.spyOn(httpClient, 'post');
    const user: Register = {
      firstName: 'Jean',
      lastName: 'Dupont',
      login: 'jean.dupont',
      password: 'Test1234!'
    };
    service.register(user);
    expect(postSpy).toHaveBeenCalledWith('/api/register', user);
  });

  it('should call login endpoint', () => {
    const httpClient = TestBed.inject(HttpClient);
    const postSpy = jest.spyOn(httpClient, 'post');
    const credentials: LoginRequest = {
      login: 'jean.dupont',
      password: 'Test1234!'
    };
    service.login(credentials);
    expect(postSpy).toHaveBeenCalledWith('/api/login', credentials, { responseType: 'text' });
  });
});