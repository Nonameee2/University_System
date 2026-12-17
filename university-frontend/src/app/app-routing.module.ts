import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './guards/auth.guard';
import { AdminGuard } from './guards/admin.guard';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { ProgramListComponent } from './components/program-list/program-list.component';
import { CourseListComponent } from './components/course-list/course-list.component';
import { StudentListComponent } from './components/student-list/student-list.component';
import { StudentCoursesComponent } from './components/student-courses/student-courses.component';
import { StudyPlanComponent } from './components/study-plan/study-plan.component';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'programs', component: ProgramListComponent, canActivate: [AuthGuard] },
  { path: 'courses', component: CourseListComponent, canActivate: [AuthGuard] },
  { path: 'students', component: StudentListComponent, canActivate: [AuthGuard] },
  { path: 'students/:id/courses', component: StudentCoursesComponent, canActivate: [AuthGuard] },
  { path: 'study-plan', component: StudyPlanComponent, canActivate: [AuthGuard, AdminGuard] },
  { path: '', redirectTo: '/programs', pathMatch: 'full' },
  { path: '**', redirectTo: '/programs' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
