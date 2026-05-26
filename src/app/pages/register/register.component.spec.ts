import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RegisterComponent } from './register.component';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';

describe('RegisterComponent', () => {
  let component: RegisterComponent;
  let fixture: ComponentFixture<RegisterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegisterComponent, ReactiveFormsModule],
      providers: [
        provideHttpClient(),
        provideRouter([])
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(RegisterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have invalid form when empty', () => {
    expect(component.registerForm.valid).toBeFalsy();
  });

  it('should have valid form when filled', () => {
    component.registerForm.controls['firstName'].setValue('Jean');
    component.registerForm.controls['lastName'].setValue('Dupont');
    component.registerForm.controls['login'].setValue('jean.dupont');
    component.registerForm.controls['password'].setValue('Test1234!');
    expect(component.registerForm.valid).toBeTruthy();
  });

  it('should not submit when form is invalid', () => {
    component.submitted = false;
    component.onSubmit();
    expect(component.submitted).toBeTruthy();
  });

  it('should reset form on reset', () => {
    component.registerForm.controls['firstName'].setValue('Jean');
    component.onReset();
    expect(component.submitted).toBeFalsy();
    expect(component.registerForm.controls['firstName'].value).toBeNull();
  });
});
