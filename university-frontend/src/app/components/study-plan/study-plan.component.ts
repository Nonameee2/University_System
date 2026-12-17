import { Component, OnInit } from '@angular/core';
import { Program } from '../../models/program.model';
import { Course } from '../../models/course.model';
import { StudyPlan } from '../../models/study-plan.model';
import { ProgramService } from '../../services/program.service';
import { CourseService } from '../../services/course.service';
import { StudyPlanService } from '../../services/study-plan.service';
import { AuthService } from '../../services/auth.service';
import { getErrorMessage } from '../../services/error-message';

@Component({
  selector: 'app-study-plan',
  templateUrl: './study-plan.component.html'
})
export class StudyPlanComponent implements OnInit {
  programs: Program[] = [];
  courses: Course[] = [];
  plans: StudyPlan[] = [];
  errorMessage: string = '';
  successMessage: string = '';

  years: number[] = [1, 2, 3, 4];
  semesters: number[] = [1, 2];

  selectedProgramId: number | null = null;
  selectedCourseId: number | null = null;
  year: number = 1;
  semester: number = 1;

  // edit mode (editingId = null means "adding a new course to the plan")
  editingId: number | null = null;

  constructor(
    private programService: ProgramService,
    private courseService: CourseService,
    private studyPlanService: StudyPlanService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    this.programService.getPrograms().subscribe({
      next: (programs: Program[]) => (this.programs = programs),
      error: (error) => (this.errorMessage = getErrorMessage(error, 'Could not load programs.'))
    });

    this.courseService.getCourses().subscribe({
      next: (courses: Course[]) => (this.courses = courses),
      error: (error) => (this.errorMessage = getErrorMessage(error, 'Could not load courses.'))
    });

    this.loadPlans();
  }

  loadPlans(): void {
    this.studyPlanService.getStudyPlans().subscribe({
      next: (plans: StudyPlan[]) => (this.plans = plans),
      error: (error) => (this.errorMessage = getErrorMessage(error, 'Could not load the study plan.'))
    });
  }

  // One method for the form: add or update, depending on editingId
  savePlan(): void {
    if (this.selectedProgramId === null || this.selectedCourseId === null) {
      return;
    }
    this.errorMessage = '';
    this.successMessage = '';

    const plan: StudyPlan = {
      program: { id: this.selectedProgramId },
      yearNumber: this.year,
      semesterNumber: this.semester,
      course: { id: this.selectedCourseId }
    };

    if (this.editingId === null) {
      this.studyPlanService.addCourseToPlan(plan).subscribe({
        next: () => {
          this.successMessage = 'Course added to the study plan.';
          this.selectedCourseId = null;   // keep program, year and semester to add the next course quickly
          this.loadPlans();
        },
        error: (error) => (this.errorMessage = getErrorMessage(error, 'Could not add the course to the plan.'))
      });
    } else {
      this.studyPlanService.updateStudyPlan(this.editingId, plan).subscribe({
        next: () => {
          this.successMessage = 'Study plan updated.';
          this.resetForm();
          this.loadPlans();
        },
        error: (error) => (this.errorMessage = getErrorMessage(error, 'Could not update the study plan.'))
      });
    }
  }

  startEdit(plan: StudyPlan): void {
    this.editingId = plan.id ?? null;
    this.selectedProgramId = plan.program?.id ?? null;
    this.selectedCourseId = plan.course?.id ?? null;
    this.year = plan.yearNumber || 1;           // old rows may hold 0, fall back to a valid value
    this.semester = plan.semesterNumber || 1;
    this.errorMessage = '';
    this.successMessage = '';

    // bring the form into view so the user sees the values were loaded
    document.getElementById('plan-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  cancelEdit(): void {
    this.resetForm();
  }

  deletePlan(plan: StudyPlan): void {
    if (plan.id === undefined) {
      return;
    }
    const label = (plan.course?.name ?? 'this course') + ' (' + (plan.program?.name ?? 'program') + ')';
    if (!confirm('Remove ' + label + ' from the study plan?')) {
      return;
    }
    this.errorMessage = '';
    this.successMessage = '';

    this.studyPlanService.deleteStudyPlan(plan.id).subscribe({
      next: () => {
        this.successMessage = 'Study plan entry deleted.';
        if (this.editingId === plan.id) {
          this.resetForm();   // the row being edited no longer exists
        }
        this.loadPlans();
      },
      error: (error) => {
        if (error.status === 404 || error.status === 500) {
          this.errorMessage = 'Could not delete: the server has no delete endpoint or the entry no longer exists.';
        } else {
          this.errorMessage = getErrorMessage(error, 'Could not delete the study plan entry.');
        }
      }
    });
  }

  private resetForm(): void {
    this.editingId = null;
    this.selectedCourseId = null;
    this.selectedProgramId = null;
    this.year = 1;
    this.semester = 1;
  }
}
