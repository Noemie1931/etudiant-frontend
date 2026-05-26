import { TestBed } from '@angular/core/testing';
import { StudentService } from './student.service';
import { provideHttpClient, HttpClient } from '@angular/common/http';
import { Student } from '../models/Student';

describe('StudentService', () => {
  let service: StudentService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient()]
    });
    service = TestBed.inject(StudentService);
    localStorage.setItem('token', 'fake-token');
  });

  afterEach(() => {
    localStorage.removeItem('token');
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should call findAll endpoint', () => {
    const httpClient = TestBed.inject(HttpClient);
    const getSpy = jest.spyOn(httpClient, 'get');
    service.findAll();
    expect(getSpy).toHaveBeenCalled();
  });

  it('should call findById endpoint', () => {
    const httpClient = TestBed.inject(HttpClient);
    const getSpy = jest.spyOn(httpClient, 'get');
    service.findById(1);
    expect(getSpy).toHaveBeenCalled();
  });

  it('should call create endpoint', () => {
    const httpClient = TestBed.inject(HttpClient);
    const postSpy = jest.spyOn(httpClient, 'post');
    const student: Student = {
      firstName: 'Jean',
      lastName: 'Dupont',
      email: 'jean@email.com'
    };
    service.create(student);
    expect(postSpy).toHaveBeenCalled();
  });

  it('should call delete endpoint', () => {
    const httpClient = TestBed.inject(HttpClient);
    const deleteSpy = jest.spyOn(httpClient, 'delete');
    service.delete(1);
    expect(deleteSpy).toHaveBeenCalled();
  });
});