import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Program } from '../models/program.model';

@Injectable({ providedIn: 'root' })
export class ProgramService {
  private readonly apiUrl = environment.apiUrl + '/programs';

  constructor(private http: HttpClient) {}

  getPrograms(): Observable<Program[]> {
    return this.http.get<Program[]>(this.apiUrl);
  }

  createProgram(program: Program): Observable<Program> {
    return this.http.post<Program>(this.apiUrl, program);
  }

  updateProgram(id: number, program: Program): Observable<Program> {
    return this.http.put<Program>(this.apiUrl + '/' + id, program);
  }

  deleteProgram(id: number): Observable<void> {
    return this.http.delete<void>(this.apiUrl + '/' + id);
  }
}
