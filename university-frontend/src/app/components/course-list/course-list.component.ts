import { Component, OnInit } from '@angular/core';
import { Course } from '../../models/course.model';
import { CourseService } from '../../services/course.service';
import { AuthService } from '../../services/auth.service';
import { getErrorMessage } from '../../services/error-message';

@Component({
  selector: 'app-course-list',
  templateUrl: './course-list.component.html'
})
export class CourseListComponent implements OnInit {
  courses: Course[] = [];
  loading: boolean = false;
  errorMessage: string = '';
  successMessage: string = '';

  // form fields + edit mode (editingId = null means "adding a new course")
  newCode: string = '';
  newName: string = '';
  newCreditHours: number = 3;
  editingId: number | null = null;

  constructor(private courseService: CourseService, public authService: AuthService) {}

  ngOnInit(): void {
    this.loadCourses();
  }

  loadCourses(): void {
    this.loading = true;
    this.errorMessage = '';

    this.courseService.getCourses().subscribe({
      next: (courses: Course[]) => {
        this.courses = courses;
        this.loading = false;
      },
      error: (error) => {
        this.errorMessage = getErrorMessage(error, 'Could not load courses.');
        this.loading = false;
      }
    });
  }

  saveCourse(): void {
    this.errorMessage = '';
    this.successMessage = '';

    const course: Course = {
      code: this.newCode,
      name: this.newName,
      creditHours: this.newCreditHours
    };

    if (this.editingId === null) {
      this.courseService.createCourse(course).subscribe({
        next: () => {
          this.successMessage = 'Course added.';
          this.resetForm();
          this.loadCourses();
        },
        error: (error) => (this.errorMessage = getErrorMessage(error, 'Could not add the course.'))
      });
    } else {
      this.courseService.updateCourse(this.editingId, course).subscribe({
        next: () => {
          this.successMessage = 'Course updated.';
          this.resetForm();
          this.loadCourses();
        },
        error: (error) => (this.errorMessage = getErrorMessage(error, 'Could not update the course.'))
      });
    }
  }

  startEdit(course: Course): void {
    this.editingId = course.id ?? null;
    this.newCode = course.code;
    this.newName = course.name;
    this.newCreditHours = course.creditHours;
    this.errorMessage = '';
    this.successMessage = '';
  }

  cancelEdit(): void {
    this.resetForm();
  }

  deleteCourse(course: Course): void {
    if (course.id === undefined) {
      return;
    }
    if (!confirm('Delete the course "' + course.code + ' - ' + course.name + '"?')) {
      return;
    }
    this.errorMessage = '';
    this.successMessage = '';

    this.courseService.deleteCourse(course.id).subscribe({
      next: () => {
        this.successMessage = 'Course deleted.';
        this.loadCourses();
      },
      error: (error) => {
        if (error.status === 409) {
          this.errorMessage = 'Cannot delete: this course is used in a study plan.';
        } else {
          this.errorMessage = getErrorMessage(error, 'Could not delete the course.');
        }
      }
    });
  }

  private resetForm(): void {
    this.editingId = null;
    this.newCode = '';
    this.newName = '';
    this.newCreditHours = 3;
  }

  
}
