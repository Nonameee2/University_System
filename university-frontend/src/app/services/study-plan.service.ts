import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { StudyPlan } from '../models/study-plan.model';

@Injectable({ providedIn: 'root' })
export class StudyPlanService {
  private readonly apiUrl = environment.apiUrl + '/study-plans';

  constructor(private http: HttpClient) {}

  addCourseToPlan(plan: StudyPlan): Observable<unknown> {
    return this.http.post(this.apiUrl, plan);
  }

  getStudyPlans(): Observable<StudyPlan[]> {
    return this.http.get<StudyPlan[]>(this.apiUrl);
  }

  updateStudyPlan(id: number, plan: StudyPlan): Observable<StudyPlan> {
    return this.http.put<StudyPlan>(this.apiUrl + '/' + id, plan);
  }

  deleteStudyPlan(id: number): Observable<void> {
    return this.http.delete<void>(this.apiUrl + '/' + id);
  }
}
