import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { MedicinesService, Medicine } from '../../services/medicines.service';

@Component({
  selector: 'app-medicines-add',
  templateUrl: './medicines-add.component.html',
  styleUrls: ['./medicines-add.component.css']
})
export class MedicinesAddComponent {
  newMedicine: Medicine = { name: '', brand: '', quantity: 0, price: 0 };

  constructor(private medicinesService: MedicinesService, private router: Router) {}

  addMedicine() {
    this.medicinesService.addMedicine(this.newMedicine).subscribe({
      next: () => {
        alert('✅ Medicine added successfully!');
        this.router.navigate(['/medicines']);
      },
      error: (err) => console.error('Failed to add medicine', err)
    });
  }
}
