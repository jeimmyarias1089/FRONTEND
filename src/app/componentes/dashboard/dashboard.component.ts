import { Component } from '@angular/core';
import { MenulaterComponent } from '../menulater/menulater.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [MenulaterComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {

}
