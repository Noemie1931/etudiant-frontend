
import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialModule } from '../../shared/material.module';
import { StudentService } from '../../core/service/student.service';
import { Student } from '../../core/models/Student';
import { Router, ActivatedRoute } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-student-detail',
  imports: [CommonModule, MaterialModule],
  templateUrl: './student-detail.component.html',
  standalone: true,
  styleUrl: './student-detail.component.css'
})
export class StudentDetailComponent implements OnInit {
  private studentService = inject(StudentService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private destroyRef = inject(DestroyRef);

  student: Student | null = null;
  isLoading: boolean = false;
  errorMessage: string = '';

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    this.isLoading = true;
    this.studentService.findById(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (student) => {
          this.student = student;
          this.isLoading = false;
        },
        error: () => {
          this.errorMessage = 'Étudiant introuvable.';
          this.isLoading = false;
        }
      });
  }

  goToEdit(): void {
    this.router.navigate(['/students', this.student?.id, 'edit']);
  }

  goBack(): void {
    this.router.navigate(['/students']);
  }
}