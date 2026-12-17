import { Component, OnInit } from '@angular/core';
import { Program } from '../../models/program.model';
import { ProgramService } from '../../services/program.service';
import { AuthService } from '../../services/auth.service';
import { getErrorMessage } from '../../services/error-message';

@Component({
  selector: 'app-program-list',
  templateUrl: './program-list.component.html'
})
export class ProgramListComponent implements OnInit {
  programs: Program[] = [];
  loading: boolean = false;
  errorMessage: string = '';
  successMessage: string = '';

  // form field + edit mode (editingId = null means "adding a new program")
  newName: string = '';
  editingId: number | null = null;

  constructor(private programService: ProgramService, public authService: AuthService) {}

  ngOnInit(): void {
    this.loadPrograms();
  }

  loadPrograms(): void {
    this.loading = true;
    this.errorMessage = '';

    this.programService.getPrograms().subscribe({
      next: (programs: Program[]) => {
        this.programs = programs;
        this.loading = false;
      },
      error: (error) => {
        this.errorMessage = getErrorMessage(error, 'Could not load programs.');
        this.loading = false;
      }
    });
  }

  // One method for the form: add or update, depending on editingId
  saveProgram(): void {
    this.errorMessage = '';
    this.successMessage = '';

    if (this.editingId === null) {
      this.programService.createProgram({ name: this.newName }).subscribe({
        next: () => {
          this.successMessage = 'Program added.';
          this.resetForm();
          this.loadPrograms();
        },
        error: (error) => (this.errorMessage = getErrorMessage(error, 'Could not add the program.'))
      });
    } else {
      this.programService.updateProgram(this.editingId, { name: this.newName }).subscribe({
        next: () => {
          this.successMessage = 'Program updated.';
          this.resetForm();
          this.loadPrograms();
        },
        error: (error) => (this.errorMessage = getErrorMessage(error, 'Could not update the program.'))
      });
    }
  }

  startEdit(program: Program): void {
    this.editingId = program.id ?? null;
    this.newName = program.name;
    this.errorMessage = '';
    this.successMessage = '';
  }

  cancelEdit(): void {
    this.resetForm();
  }

  deleteProgram(program: Program): void {
    if (program.id === undefined) {
      return;
    }
    if (!confirm('Delete the program "' + program.name + '"?')) {
      return;
    }
    this.errorMessage = '';
    this.successMessage = '';

    this.programService.deleteProgram(program.id).subscribe({
      next: () => {
        this.successMessage = 'Program deleted.';
        this.loadPrograms();
      },
      error: (error) => {
        if (error.status === 409) {
          this.errorMessage = 'Cannot delete: students or study plans use this program.';
        } else {
          this.errorMessage = getErrorMessage(error, 'Could not delete the program.');
        }
      }
    });
  }

  private resetForm(): void {
    this.editingId = null;
    this.newName = '';
  }
}
