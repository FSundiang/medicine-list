import { Routes } from '@angular/router';
import { MedicineListComponent } from './components/medicine-list.component';

export const routes: Routes = [
  { path: '', redirectTo: 'medicines', pathMatch: 'full' },
  { path: 'medicines', component: MedicineListComponent },

];
