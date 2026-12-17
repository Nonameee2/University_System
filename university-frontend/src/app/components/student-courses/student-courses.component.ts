import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Course } from '../../models/course.model';
import { Student } from '../../models/student.model';
import { StudentService } from '../../services/student.service';
import { getErrorMessage } from '../../services/error-message';

@Component({
  selector: 'app-student-courses',
  templateUrl: './student-courses.component.html'
})
export class StudentCoursesComponent implements OnInit {
  student: Student | null = null;
  courses: Course[] = [];
  loading: boolean = false;
  errorMessage: string = '';

  constructor(private route: ActivatedRoute, private studentService: StudentService) {}

  ngOnInit(): void {
    // The id comes from the URL:  /students/3/courses
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.loadData(id);
  }

  loadData(id: number): void {
    this.loading = true;
    this.errorMessage = '';

    this.studentService.getStudent(id).subscribe({
      next: (student: Student) => (this.student = student),
      error: (error) => (this.errorMessage = getErrorMessage(error, 'Could not load the student.'))
    });

    this.studentService.getStudentCourses(id).subscribe({
      next: (courses: Course[]) => {
        this.courses = courses;
        this.loading = false;
      },
      error: (error) => {
        this.errorMessage = getErrorMessage(error, 'Could not load the courses.');
        this.loading = false;
      }
    });
  }

  // Total credit hours of the courses shown
  get totalCredits(): number {
    return this.courses.reduce((sum, course) => sum + course.creditHours, 0);
  }
}
