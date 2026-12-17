import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { JwtInterceptor } from './interceptors/jwt.interceptor';
import { NavbarComponent } from './components/navbar/navbar.component';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { ProgramListComponent } from './components/program-list/program-list.component';
import { CourseListComponent } from './components/course-list/course-list.component';
import { StudentListComponent } from './components/student-list/student-list.component';
import { StudentCoursesComponent } from './components/student-courses/student-courses.component';
import { StudyPlanComponent } from './components/study-plan/study-plan.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    LoginComponent,
    RegisterComponent,
    ProgramListComponent,
    CourseListComponent,
    StudentListComponent,
    StudentCoursesComponent,
    StudyPlanComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,        // needed for [(ngModel)]
    HttpClientModule    // needed for HttpClient
  ],
  providers: [
    // Registers the interceptor that adds the JWT to every request
    { provide: HTTP_INTERCEPTORS, useClass: JwtInterceptor, multi: true }
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
