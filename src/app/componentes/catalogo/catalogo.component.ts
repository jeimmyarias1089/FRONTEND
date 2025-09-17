import { Component, OnInit } from '@angular/core';
import { MenuComponent } from '../menu/menu.component';
import { FooterComponent } from '../footer/footer.component';
import { PeticionService } from '../../servicios/peticion.service';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterModule } from '@angular/router';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [MenuComponent, FooterComponent, CommonModule,RouterModule],
  templateUrl: './catalogo.component.html',
  styleUrl: './catalogo.component.css'
})
export class CatalogoComponent implements OnInit {
  datos:any[] = []

  ngOnInit(): void {
    this.CargarProductos()
  }
  constructor(private peticion:PeticionService){}

  CargarProductos(){
    let post = {
      host:this.peticion.hostReal,
      path:"/productos/Listar",
      payload:{
      }
    }

  this.peticion.Get(post.host + post.path).then((res:any) =>{
    this.datos = res.datos
  })


  }
}
