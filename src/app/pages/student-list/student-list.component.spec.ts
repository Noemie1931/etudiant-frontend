import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StudentListComponent } from './student-list.component';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';

describe('StudentListComponent', () => {
  let component: StudentListComponent;
  let fixture: ComponentFixture<StudentListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentListComponent],
      providers: [
        provideHttpClient(),
        provideRouter([])
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(StudentListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have empty students list initially', () => {
    expect(component.students).toEqual([]);
  });

  it('should navigate to create page', () => {
    const routerSpy = jest.spyOn((component as any).router, 'navigate');
    component.goToCreate();
    expect(routerSpy).toHaveBeenCalledWith(['/students/create']);
  });

  it('should navigate to detail page', () => {
    const routerSpy = jest.spyOn((component as any).router, 'navigate');
    component.goToDetail(1);
    expect(routerSpy).toHaveBeenCalledWith(['/students', 1]);
  });

  it('should have isLoading false initially', () => {
    expect(component.isLoading).toBeTruthy();
  });
});