import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StudentDetailComponent } from './student-detail.component';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';

describe('StudentDetailComponent', () => {
  let component: StudentDetailComponent;
  let fixture: ComponentFixture<StudentDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentDetailComponent],
      providers: [
        provideHttpClient(),
        provideRouter([])
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(StudentDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have null student initially', () => {
    expect(component.student).toBeNull();
  });

  it('should have isLoading true while loading', () => {
    expect(component.isLoading).toBeTruthy();
  });

  it('should navigate back to students list', () => {
    const routerSpy = jest.spyOn((component as any).router, 'navigate');
    component.goBack();
    expect(routerSpy).toHaveBeenCalledWith(['/students']);
  });

  it('should have empty error message initially', () => {
    expect(component.errorMessage).toBe('');
  });
});
