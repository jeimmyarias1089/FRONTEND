import { Component } from '@angular/core';
import { MenuComponent } from '../menu/menu.component';
import { FooterComponent } from '../footer/footer.component';
import { FormsModule } from '@angular/forms';
import { PeticionService } from '../../servicios/peticion.service';

declare var Swal:any

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [MenuComponent, FooterComponent, FormsModule],
  templateUrl: './registro.component.html',
  styleUrl: './registro.component.css'
})
export class RegistroComponent {



constructor(private peticion:PeticionService){}

  nombre:string = ""
  telefono:number = 0
  email:string = ""
  password:string = ""


  Registrar(){
  let post = {
  host:this.peticion.hostReal,
  path:"/usuarios/Registrar",
  payload:{
    nombre:this.nombre,
    telefono:this.telefono,
    email:this.email,
    password:this.password
  }
}

this.peticion.Post(post.host + post.path,post.payload).then((res:any) =>{
  if(res.state === false){
    Swal.fire({
      title: "Ouch!",
      text: res.mensaje,
      icon: "error"
    });
  }
  else{
    Swal.fire({
      title: "Que Bien!",
      text: res.mensaje,
      icon: "success"
    });
  }
})

}

}
