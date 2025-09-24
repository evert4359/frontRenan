import { Component, HostListener } from '@angular/core';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent  {
  title = 'appFront';

  @HostListener('window:beforeunload', ['$event'])
   clearLocalStorageOnClose(event: Event): void {
    const usuario = localStorage.getItem('usuario');
    if (!usuario) {
      localStorage.removeItem('usuario'); // o lo que quieras borrar
      localStorage.removeItem('nombreusuario');
    }
   }


}


