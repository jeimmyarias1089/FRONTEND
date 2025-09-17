import { Component } from '@angular/core';
import { MenulaterComponent } from '../menulater/menulater.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PeticionService } from '../../servicios/peticion.service';
declare var Swal:any
declare var $:any
@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [MenulaterComponent, CommonModule, FormsModule],
  templateUrl: './productos.component.html',
  styleUrl: './productos.component.css'
})
export class ProductosComponent {
constructor(private peticion:PeticionService){}
  datos:any[] = []

  nombre = ""
  codigo = ""
  descripcion = ""
  cantidad = ""
  precio = ""
  imagen = "assets/default.png"
  estado = "Activo"

  idseleccionado:string = ""


  ngOnInit(): void {
    this.CargarDatos()
  }

  CargarDatos(){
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

  Nuevo(){
    $('#exampleModal').modal('show')
    this.nombre = ""
    this.codigo = ""
    this.idseleccionado = ""
    this.descripcion = ""
    this.imagen = "assets/default.png"
    this.precio ="0"
    this.estado = "Activo"
    this.cantidad = "0"
  }


  Guardar(){
    let post = {
      host:this.peticion.hostReal,
      path:"/productos/Guardar",
      payload:{
        nombre:this.nombre,
        codigo:this.codigo,
        descripcion:this.descripcion,
        cantidad:this.cantidad,
        precio:this.precio,
        estado:this.estado,
        imagen:this.imagen,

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
        this.CargarDatos()
        $('#exampleModal').modal('hide')
        Swal.fire({
          title: "Que Bien!",
          text: res.mensaje,
          icon: "success"
        });
      }

    })
  }

  EditarId(_id:string){
    console.log(_id)
    this.idseleccionado = _id

    let post = {
      host:this.peticion.hostReal,
      path:"/productos/ListarId",
      payload:{
        _id:_id
      }
    }

  this.peticion.Post(post.host + post.path, post.payload).then((res:any) =>{
    console.log(res)
    $('#exampleModal').modal('show')
    this.nombre = res.datos[0].nombre
    this.codigo = res.datos[0].codigo
    this.descripcion = res.datos[0].descripcion
    this.precio = res.datos[0].precio
    this.estado = res.datos[0].estado
    this.imagen = res.datos[0].imagen
  })


  }

  Actualizar(){
    let post = {
      host:this.peticion.hostReal,
      path:"/productos/Actualizar",
      payload:{
        _id:this.idseleccionado,
        nombre:this.nombre,
        descripcion:this.descripcion,
        cantidad:this.cantidad,
        precio:this.precio,
        estado:this.estado,
        imagen:this.imagen,

      }
    }

    this.peticion.Put(post.host + post.path, post.payload).then((res:any) => {
      if(res.state === false){
        Swal.fire({
          title: "Ouch!",
          text: res.mensaje,
          icon: "error"
        });
      }
      else{
        this.CargarDatos()
        $('#exampleModal').modal('hide')
        Swal.fire({
          title: "Que Bien!",
          text: res.mensaje,
          icon: "success"
        });
      }
    })

  }

  Eliminar(){
    let post = {
      host:this.peticion.hostReal,
      path:"/productos/Eliminar",
      payload:{
        _id:this.idseleccionado,

      }
    }

    console.log(post)

    this.peticion.Post(post.host + post.path, post.payload).then((res:any) => {
      if(res.state === false){
        Swal.fire({
          title: "Ouch!",
          text: res.mensaje,
          icon: "error"
        });
      }
      else{
        this.CargarDatos()
        $('#exampleModal').modal('hide')
        Swal.fire({
          title: "Que Bien!",
          text: res.mensaje,
          icon: "success"
        });
      }
    })
  }
}
