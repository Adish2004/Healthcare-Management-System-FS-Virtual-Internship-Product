import { Component, OnInit } from '@angular/core';
import { PatientService } from '../../services/patient.service';
import { DoctorsService } from '../../services/doctors.service';
import { MedicinesService } from '../../services/medicines.service';
import { AppointmentService } from '../../services/appointment.service';

// Chart.js imports
import { ChartOptions, ChartType, ChartData } from 'chart.js';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  totalPatients = 0;
  totalDoctors = 0;
  totalAppointments = 0;
  totalMedicines = 0;

  // Pie Chart
  public pieChartData: ChartData<'pie', number[], string> = {
    labels: ['Patients', 'Doctors', 'Appointments', 'Medicines'],
    datasets: [{
      data: [0, 0, 0, 0],
      backgroundColor: ['#0077b6', '#00b4d8', '#90e0ef', '#caf0f8'],
      hoverOffset: 20,
      borderColor: '#fff',
      borderWidth: 2
    }]
  };
  public pieChartType: ChartType = 'pie';
  public pieChartOptions: ChartOptions<'pie'> = {
    responsive: true,
    plugins: {
      legend: { position: 'bottom', labels: { color: '#023e8a', font: { weight: 'bold' } } },
      tooltip: { enabled: true, backgroundColor: '#023e8a', titleColor: '#fff', bodyColor: '#fff' }
    }
  };

  // Bar Chart
  public barChartData: ChartData<'bar', number[], string> = {
    labels: ['Patients', 'Doctors', 'Appointments', 'Medicines'],
    datasets: [{
      data: [0, 0, 0, 0],
      label: 'Counts',
      backgroundColor: [
        'rgba(0, 119, 182, 0.8)',
        'rgba(0, 180, 216, 0.8)',
        'rgba(144, 224, 239, 0.8)',
        'rgba(202, 240, 248, 0.8)'
      ],
      borderRadius: 10
    }]
  };
  public barChartType: ChartType = 'bar';
  public barChartOptions: ChartOptions<'bar'> = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: { backgroundColor: '#023e8a', titleColor: '#fff', bodyColor: '#fff' }
    },
    scales: {
      y: { beginAtZero: true, ticks: { stepSize: 1, color: '#023e8a', font: { weight: 'bold' } } },
      x: { ticks: { color: '#023e8a', font: { weight: 'bold' } } }
    }
  };

  constructor(
    private patientService: PatientService,
    private doctorsService: DoctorsService,
    private medicinesService: MedicinesService,
    private appointmentService: AppointmentService
  ) {}

  ngOnInit(): void {
    this.loadCounts();
  }

  loadCounts() {
    this.patientService.getAllPatients().subscribe({
      next: data => { this.totalPatients = data.length; this.updateCharts(); },
      error: err => console.error('Failed to load patients', err)
    });

    this.doctorsService.getAllDoctors().subscribe({
      next: data => { this.totalDoctors = data.length; this.updateCharts(); },
      error: err => console.error('Failed to load doctors', err)
    });

    this.medicinesService.getAllMedicines().subscribe({
      next: data => { this.totalMedicines = data.length; this.updateCharts(); },
      error: err => console.error('Failed to load medicines', err)
    });

    this.appointmentService.getAllAppointments().subscribe({
      next: data => { this.totalAppointments = data.length; this.updateCharts(); },
      error: err => console.error('Failed to load appointments', err)
    });
  }

  updateCharts() {
    // Force change detection by creating new objects
    this.pieChartData = {
      ...this.pieChartData,
      datasets: [{
        ...this.pieChartData.datasets[0],
        data: [this.totalPatients, this.totalDoctors, this.totalAppointments, this.totalMedicines]
      }]
    };

    this.barChartData = {
      ...this.barChartData,
      datasets: [{
        ...this.barChartData.datasets[0],
        data: [this.totalPatients, this.totalDoctors, this.totalAppointments, this.totalMedicines]
      }]
    };
  }
}
