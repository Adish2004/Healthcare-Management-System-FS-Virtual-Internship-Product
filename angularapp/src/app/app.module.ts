import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { ReactiveFormsModule } from '@angular/forms';
import { FormsModule } from '@angular/forms';           
import { HttpClientModule } from '@angular/common/http';
import { MatIconModule } from '@angular/material/icon';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NgChartsModule } from 'ng2-charts';

// import { SignupComponent } from './components/signup/signup.component';
import { LoginComponent } from './components/login/login.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { PatientsComponent } from './components/patients/patients.component';
import { DoctorsComponent } from './components/doctors/doctors.component';
import { AppointmentsComponent } from './components/appointments/appointments.component';
import { MedicinesComponent } from './components/medicines/medicines.component';
import { PatientsAddComponent } from './components/patients-add/patients-add.component';
import { PatientsEditComponent } from './components/patients-edit/patients-edit.component';
import { DoctorsAddComponent } from './components/doctors-add/doctors-add.component';
import { DoctorsEditComponent } from './components/doctors-edit/doctors-edit.component';
import { AppointmentsAddComponent } from './components/appointments-add/appointments-add.component';
import { AppointmentsEditComponent } from './components/appointments-edit/appointments-edit.component';
import { MedicinesAddComponent } from './components/medicines-add/medicines-add.component';
import { MedicinesEditComponent } from './components/medicines-edit/medicines-edit.component';
import { AdminAddComponent } from './components/admin-add/admin-add.component';
import { AdminEditComponent } from './components/admin-edit/admin-edit.component';
import { AdminListComponent } from './components/admin-list/admin-list.component';
import { MatSnackBarModule } from '@angular/material/snack-bar';

@NgModule({
  declarations: [
    AppComponent,
    // SignupComponent,
    LoginComponent,
    NavbarComponent,
    DashboardComponent,
    PatientsComponent,
    DoctorsComponent,
    AppointmentsComponent,
    MedicinesComponent,
    PatientsAddComponent,
    PatientsEditComponent,
    DoctorsAddComponent,
    DoctorsEditComponent,
    AppointmentsAddComponent,
    AppointmentsEditComponent,
    MedicinesAddComponent,
    MedicinesEditComponent,
    AdminAddComponent,
    AdminEditComponent,
    AdminListComponent,
  ],
  
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    MatIconModule,
    MatSnackBarModule,
    NgChartsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
