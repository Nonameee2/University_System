import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Student } from '../models/student.model';
import { Course } from '../models/course.model';

@Injectable({ providedIn: 'root' })
export class StudentService {
  private readonly apiUrl = environment.apiUrl + '/students';

  constructor(private http: HttpClient) {}

  getStudents(): Observable<Student[]> {
    return this.http.get<Student[]>(this.apiUrl);
  }

  getStudent(id: number): Observable<Student> {
    return this.http.get<Student>(this.apiUrl + '/' + id);
  }

  createStudent(student: Student): Observable<Student> {
    return this.http.post<Student>(this.apiUrl, student);
  }

  updateStudent(id: number, student: Student): Observable<Student> {
    return this.http.put<Student>(this.apiUrl + '/' + id, student);
  }

  deleteStudent(id: number): Observable<void> {
    return this.http.delete<void>(this.apiUrl + '/' + id);
  }

  // The courses of the student's program, current year and current term
  getStudentCourses(id: number): Observable<Course[]> {
    return this.http.get<Course[]>(this.apiUrl + '/' + id + '/courses');
  }
}
