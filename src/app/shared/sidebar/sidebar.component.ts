import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SidebarService } from 'src/app/services/sidebar.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
  ]
})
export class SidebarComponent implements OnInit {

  memuItems!: any[];
  nombreUsuario: string = '';

  constructor(private router: Router, private sidebarService: SidebarService) {
  }
  ngOnInit(): void {
    const nombre = localStorage.getItem('nombreusuario');
    this.nombreUsuario = nombre ? nombre : 'Invitado';
    this.memuItems = this.sidebarService.menu;
  }

  logout(): void {
    localStorage.removeItem('usuario'); // elimina la sesión
    localStorage.removeItem('nombreusuario');
    this.router.navigate(['/login']);   // redirige al login
  }


}




