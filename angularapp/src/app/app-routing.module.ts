import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
// import { SignupComponent } from './components/signup/signup.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { PatientsComponent } from './components/patients/patients.component';
import { DoctorsComponent } from './components/doctors/doctors.component';
import { MedicinesComponent } from './components/medicines/medicines.component';
import { AppointmentsComponent } from './components/appointments/appointments.component';
import { PatientsAddComponent } from './components/patients-add/patients-add.component';
import { PatientsEditComponent } from './components/patients-edit/patients-edit.component';
import { DoctorsAddComponent } from './components/doctors-add/doctors-add.component';
import { DoctorsEditComponent } from './components/doctors-edit/doctors-edit.component';
import { AppointmentsAddComponent } from './components/appointments-add/appointments-add.component';
import { AppointmentsEditComponent } from './components/appointments-edit/appointments-edit.component';
import { MedicinesAddComponent } from './components/medicines-add/medicines-add.component';
import { MedicinesEditComponent } from './components/medicines-edit/medicines-edit.component';
import { AdminListComponent } from './components/admin-list/admin-list.component';
import { AdminAddComponent } from './components/admin-add/admin-add.component';
import { AdminEditComponent } from './components/admin-edit/admin-edit.component';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' }, 
  { path: 'login', component: LoginComponent },
  // { path: 'signup', component: SignupComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'patients', component: PatientsComponent },
  { path: 'patients/add', component: PatientsAddComponent },
  { path: 'patients/edit/:id', component: PatientsEditComponent },
  { path: 'doctors', component: DoctorsComponent },
  { path: 'doctors/add', component: DoctorsAddComponent },
  { path: 'doctors/edit/:id', component: DoctorsEditComponent },
  { path: 'appointments', component: AppointmentsComponent },
  { path: 'appointments/add', component: AppointmentsAddComponent },
  { path: 'appointments/edit/:id', component: AppointmentsEditComponent },
  { path: 'medicines', component: MedicinesComponent },
  { path: 'medicines/add', component: MedicinesAddComponent },
  { path: 'medicines/edit/:id', component: MedicinesEditComponent },
  { path: 'admin/list', component: AdminListComponent },
  { path: 'admin/add', component: AdminAddComponent },
  { path: 'admin/edit/:id', component: AdminEditComponent },

  { path: '**', redirectTo: 'dashboard' }, // fallback route
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
