import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StudentFormComponent } from './student-form.component';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';

describe('StudentFormComponent', () => {
  let component: StudentFormComponent;
  let fixture: ComponentFixture<StudentFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentFormComponent, ReactiveFormsModule],
      providers: [
        provideHttpClient(),
        provideRouter([])
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(StudentFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have invalid form when empty', () => {
    expect(component.studentForm.valid).toBeFalsy();
  });

  it('should have valid form when filled', () => {
    component.studentForm.controls['firstName'].setValue('Jean');
    component.studentForm.controls['lastName'].setValue('Dupont');
    component.studentForm.controls['email'].setValue('jean@email.com');
    expect(component.studentForm.valid).toBeTruthy();
  });

  it('should not submit when form is invalid', () => {
    component.submitted = false;
    component.onSubmit();
    expect(component.submitted).toBeTruthy();
  });

  it('should reset form on cancel', () => {
    component.studentForm.controls['firstName'].setValue('Jean');
    component.onCancel();
    expect(component.submitted).toBeFalsy();
  });
});