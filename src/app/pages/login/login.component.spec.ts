import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoginComponent } from './login.component';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginComponent, ReactiveFormsModule],
      providers: [
        provideHttpClient(),
        provideRouter([])
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have invalid form when empty', () => {
    expect(component.loginForm.valid).toBeFalsy();
  });

  it('should have valid form when filled', () => {
    component.loginForm.controls['login'].setValue('test.user');
    component.loginForm.controls['password'].setValue('Test1234!');
    expect(component.loginForm.valid).toBeTruthy();
  });

  it('should not submit when form is invalid', () => {
    component.submitted = false;
    component.onSubmit();
    expect(component.submitted).toBeTruthy();
  });

  it('should reset form on reset', () => {
    component.loginForm.controls['login'].setValue('test.user');
    component.onReset();
    expect(component.submitted).toBeFalsy();
    expect(component.loginForm.controls['login'].value).toBeNull();
  });
});