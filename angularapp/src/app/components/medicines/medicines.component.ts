import { Component, OnInit } from '@angular/core';
import { MedicinesService, Medicine } from '../../services/medicines.service';

@Component({
  selector: 'app-medicines',
  templateUrl: './medicines.component.html',
  styleUrls: ['./medicines.component.css']
})
export class MedicinesComponent implements OnInit {
  medicines: Medicine[] = [];

  constructor(private medicinesService: MedicinesService) {}

  ngOnInit(): void {
    this.loadMedicines();
  }

  loadMedicines() {
    this.medicinesService.getAllMedicines().subscribe({
      next: (data) => this.medicines = data,
      error: (err) => console.error('Failed to load medicines', err)
    });
  }

  deleteMedicine(id: number) {
    this.medicinesService.deleteMedicine(id).subscribe({
      next: () => {
        alert('🗑️ Medicine deleted successfully!');
        this.loadMedicines();
      },
      error: (err) => console.error('Delete failed', err)
    });
  }
}
