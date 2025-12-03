import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor, NgClass } from '@angular/common';


@Component({
  selector: 'medicine-list',
  standalone: true,
  imports: [FormsModule, NgFor, NgClass],
  templateUrl: './medicine-list.component.html',
  styleUrls: ['./medicine-list.component.css']
})
export class MedicineListComponent {


  searchTerm: string = '';
  selectedStatus: string = 'All';

  dropdownOpen = false;

  medicines = [
    { 
      name: 'Paracetamol 500mg', 
      brand: 'Tablets', 
      priceMin: 5.99, 
      priceMax: 8.99, status: 'In Stock', 
      pharmacies: [{ name: 'Cangcata Branch' }, { name: 'Babo Sacan Branch' }] 
    },
    { 
      name: 'Sambong Releaf', 
      brand: 'Tablets', 
      priceMin: 5.99, 
      priceMax: 8.99, status: 'Out of Stock', 
      pharmacies: [{ name: 'Cangcata Branch' }, { name: 'Babo Sacan Branch' }] 
    },

    { 
      name: 'Cetirizine Zykast', 
      brand: 'Tablets', 
      priceMin: 15.00, 
      priceMax: 17.00, status: 'In Stock', 
      pharmacies: [{ name: 'Cangcata Branch' }, { name: 'Babo Sacan Branch' }] 
    },
    { 
      name: 
      'Amoxicillin 250mg', 
      brand: 'Capsules', 
      priceMin: 6.0, 
      priceMax: 8.0, 
      status: 'Out of Stock', 
      pharmacies: [{ name: 'Cangcata Branch' }, { name: 'Babo Sacan Branch' }] 
    },
    { 
      name: 'Ibuprofen 200mg', 
      brand: 'Tablets', 
      priceMin: 7.49, 
      priceMax: 8.99, 
      status: 'Limited Stock', 
      pharmacies: [{ name: 'Campite Branch' }, { name: 'Babo Sacan Branch' }]
    }
  ];

  get filteredMedicines() {
    return this.medicines.filter(med => {
      const matchesSearch = med.name.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchesFilter = this.selectedStatus === 'All' || med.status === this.selectedStatus;
      return matchesSearch && matchesFilter;
    });
  }

  toggleDropdown() {
    this.dropdownOpen = !this.dropdownOpen;
  }

  selectStatus(status: string) {
    this.selectedStatus = status;
    this.dropdownOpen = false;
  }
}
