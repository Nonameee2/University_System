import { Component, OnInit } from '@angular/core';
import { Student } from '../../models/student.model';
import { Program } from '../../models/program.model';
import { StudentService } from '../../services/student.service';
import { ProgramService } from '../../services/program.service';
import { AuthService } from '../../services/auth.service';
import { getErrorMessage } from '../../services/error-message';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html'
})
export class StudentListComponent implements OnInit {
  students: Student[] = [];
  programs: Program[] = [];          // used by the program drop-down
  loading: boolean = false;
  errorMessage: string = '';
  successMessage: string = '';

  years: number[] = [1, 2, 3, 4];
  semesters: number[] = [1, 2];

  // form fields + edit mode (editingId = null means "adding a new student")
  newUniversityId: string = '';
  newName: string = '';
  selectedProgramId: number | null = null;
  newYear: number = 1;
  newSemester: number = 1;
  editingId: number | null = null;

  constructor(
    private studentService: StudentService,
    private programService: ProgramService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadStudents();
    if (this.authService.isAdmin()) {
      this.loadPrograms();
    }
  }

  loadStudents(): void {
    this.loading = true;
    this.errorMessage = '';

    this.studentService.getStudents().subscribe({
      next: (students: Student[]) => {
        this.students = students;
        this.loading = false;
      },
      error: (error) => {
        this.errorMessage = getErrorMessage(error, 'Could not load students.');
        this.loading = false;
      }
    });
  }

  loadPrograms(): void {
    this.programService.getPrograms().subscribe({
      next: (programs: Program[]) => (this.programs = programs),
      error: (error) => (this.errorMessage = getErrorMessage(error, 'Could not load programs.'))
    });
  }

  // One method for the form: add or update, depending on editingId
  saveStudent(): void {
    if (this.selectedProgramId === null) {
      return;
    }
    this.errorMessage = '';
    this.successMessage = '';

    const student: Student = {
      universityId: this.newUniversityId,
      name: this.newName,
      program: { id: this.selectedProgramId },
      currentYear: this.newYear,
      currentSemester: this.newSemester
    };

    if (this.editingId === null) {
      this.studentService.createStudent(student).subscribe({
        next: () => {
          this.successMessage = 'Student added.';
          this.resetForm();
          this.loadStudents();
        },
        error: (error) => (this.errorMessage = getErrorMessage(error, 'Could not add the student.'))
      });
    } else {
      this.studentService.updateStudent(this.editingId, student).subscribe({
        next: () => {
          this.successMessage = 'Student updated.';
          this.resetForm();
          this.loadStudents();
        },
        error: (error) => (this.errorMessage = getErrorMessage(error, 'Could not update the student.'))
      });
    }
  }

  startEdit(student: Student): void {
    this.editingId = student.id ?? null;
    this.newUniversityId = student.universityId;
    this.newName = student.name;
    this.selectedProgramId = student.program.id ?? null;
    this.newYear = student.currentYear;
    this.newSemester = student.currentSemester;
    this.errorMessage = '';
    this.successMessage = '';
  }

  cancelEdit(): void {
    this.resetForm();
  }

  deleteStudent(student: Student): void {
    if (student.id === undefined) {
      return;
    }
    if (!confirm('Delete the student "' + student.name + '"?')) {
      return;
    }
    this.errorMessage = '';
    this.successMessage = '';

    this.studentService.deleteStudent(student.id).subscribe({
      next: () => {
        this.successMessage = 'Student deleted.';
        this.loadStudents();
      },
      error: (error) => (this.errorMessage = getErrorMessage(error, 'Could not delete the student.'))
    });
  }

  private resetForm(): void {
    this.editingId = null;
    this.newUniversityId = '';
    this.newName = '';
    this.selectedProgramId = null;
    this.newYear = 1;
    this.newSemester = 1;
  }
}
