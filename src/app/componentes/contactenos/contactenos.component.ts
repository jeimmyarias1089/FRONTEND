import { Component } from '@angular/core';
import { MenuComponent } from '../menu/menu.component';
import { FooterComponent } from "../footer/footer.component";

@Component({
  selector: 'app-contactenos',
  standalone: true,
  imports: [MenuComponent, FooterComponent],
  templateUrl: './contactenos.component.html',
  styleUrl: './contactenos.component.css'
})
export class ContactenosComponent {

}
