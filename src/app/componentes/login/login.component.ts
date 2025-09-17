import { Component } from '@angular/core';
import { FooterComponent } from "../footer/footer.component";
import { MenuComponent } from '../menu/menu.component';
import { PeticionService } from '../../servicios/peticion.service';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

declare var Swal:any
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [MenuComponent, FooterComponent, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  constructor(private peticion:PeticionService, private router:Router){}


    email:string = ""
    password:string = ""


    Login(){
    let post = {
    host:this.peticion.hostReal,
    path:"/usuarios/login",
    payload:{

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
      this.router.navigate(["/dashboard"])
    }
  })

  }
}
