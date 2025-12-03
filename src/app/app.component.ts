import { Component } from '@angular/core';
import { MedicineListComponent } from './components/medicine-list.component'; 

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MedicineListComponent], 
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'medicine-app';
}
