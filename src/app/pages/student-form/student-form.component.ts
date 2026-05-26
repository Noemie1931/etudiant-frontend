import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MaterialModule } from '../../shared/material.module';
import { StudentService } from '../../core/service/student.service';
import { Student } from '../../core/models/Student';
import { Router, ActivatedRoute } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-student-form',
  imports: [CommonModule, MaterialModule],
  templateUrl: './student-form.component.html',
  standalone: true,
  styleUrl: './student-form.component.css'
})
export class StudentFormComponent implements OnInit {
  private studentService = inject(StudentService);
  private formBuilder = inject(FormBuilder);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private destroyRef = inject(DestroyRef);

  studentForm: FormGroup = new FormGroup({});
  submitted: boolean = false;
  errorMessage: string = '';
  isLoading: boolean = false;
  isEditMode: boolean = false;
  studentId: number | null = null;

  ngOnInit(): void {
    this.studentForm = this.formBuilder.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]]
    });

    this.studentId = this.route.snapshot.params['id'];
    if (this.studentId) {
      this.isEditMode = true;
      this.studentService.findById(this.studentId)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: (student) => {
            this.studentForm.patchValue(student);
          },
          error: () => {
            this.errorMessage = 'Étudiant introuvable.';
          }
        });
    }
  }

  get form() {
    return this.studentForm.controls;
  }

  onSubmit(): void {
    this.submitted = true;
    if (this.studentForm.invalid) {
      return;
    }
    this.isLoading = true;
    const student: Student = this.studentForm.value;

    if (this.isEditMode && this.studentId) {
      this.studentService.update(this.studentId, student)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: () => {
            this.isLoading = false;
            this.router.navigate(['/students']);
          },
          error: () => {
            this.isLoading = false;
            this.errorMessage = 'Erreur lors de la modification.';
          }
        });
    } else {
      this.studentService.create(student)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: () => {
            this.isLoading = false;
            this.router.navigate(['/students']);
          },
          error: () => {
            this.isLoading = false;
            this.errorMessage = 'Erreur lors de la création.';
          }
        });
    }
  }

  onCancel(): void {
    this.router.navigate(['/students']);
  }
}
