import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MedicinesService, Medicine } from '../../services/medicines.service';

@Component({
  selector: 'app-medicines-edit',
  templateUrl: './medicines-edit.component.html',
  styleUrls: ['./medicines-edit.component.css']
})
export class MedicinesEditComponent implements OnInit {
  medicine: Medicine = { name: '', brand: '', quantity: 0, price: 0 };
  medicineId!: number;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private medicinesService: MedicinesService
  ) {}

  ngOnInit(): void {
    this.medicineId = Number(this.route.snapshot.paramMap.get('id'));
    this.medicinesService.getMedicineById(this.medicineId).subscribe({
      next: (data) => this.medicine = data,
      error: (err) => console.error('Failed to load medicine', err)
    });
  }

  updateMedicine() {
    this.medicinesService.updateMedicine(this.medicineId, this.medicine).subscribe({
      next: () => {
        alert('✏️ Medicine updated successfully!');
        this.router.navigate(['/medicines']);
      },
      error: (err) => console.error('Failed to update medicine', err)
    });
  }

  cancel() {
    this.router.navigate(['/medicines']);
  }
}
