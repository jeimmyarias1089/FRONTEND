import { Routes } from '@angular/router';
import { HomeComponent } from './componentes/home/home.component';
import { MisionComponent } from './componentes/mision/mision.component';
import { VisionComponent } from './componentes/vision/vision.component';
import { ContactenosComponent } from './componentes/contactenos/contactenos.component';
import { RegistroComponent } from './componentes/registro/registro.component';
import { LoginComponent } from './componentes/login/login.component';
import { ActivarComponent } from './componentes/activar/activar.component';
import { DashboardComponent } from './componentes/dashboard/dashboard.component';
import { UsuariosComponent } from './componentes/usuarios/usuarios.component';
import { ProductosComponent } from './componentes/productos/productos.component';
import { ServiciosComponent } from './componentes/servicios/servicios.component';
import { CatalogoComponent } from './componentes/catalogo/catalogo.component';
import { DetalladoComponent } from './componentes/detallado/detallado.component';

export const routes: Routes = [
  {path:"", component:HomeComponent, pathMatch:"full"},
  {path:"detallado/:id", component:DetalladoComponent, pathMatch:"full"},
  {path:"mision", component:MisionComponent, pathMatch:"full"},
  {path:"vision", component:VisionComponent, pathMatch:"full"},
  {path:"contactenos", component:ContactenosComponent, pathMatch:"full"},
  {path:"registro", component:RegistroComponent, pathMatch:"full"},
  {path:"catalogo", component:CatalogoComponent, pathMatch:"full"},
  {path:"login", component:LoginComponent, pathMatch:"full"},
  {path:"usuarios", component:UsuariosComponent, pathMatch:"full"},
  {path:"productos", component:ProductosComponent, pathMatch:"full"},
  {path:"servicios", component:ServiciosComponent, pathMatch:"full"},
  {path:"dashboard", component:DashboardComponent, pathMatch:"full"},
  {path:"activar/:correo/:codigo", component:ActivarComponent, pathMatch:"full"}

];
