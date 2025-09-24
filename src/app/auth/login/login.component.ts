import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import Urls from 'src/app/constants/Urls';
import { LoginService } from 'src/app/services/login.service';
import { FormGroup } from '@angular/forms';



@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  constructor(private frmB: FormBuilder, private srvLogeo: LoginService,
    private router: Router) { }

  public formLogin = this.frmB.group({
    usuario: new FormControl(''),
    clave: new FormControl('')
  });

  arrayData: any = [];

  mostrarFormulario = false;



  ngOnInit(): void {
    const usuario = localStorage.getItem('usuario');
    const rutaActual = this.router.url;

    if (usuario && rutaActual === '/login') {
      this.router.navigate(['/dashboard']);
    } else {
      this.mostrarFormulario = true;
    }
  }


  onLogin() {
    debugger
    let uname = this.formLogin.controls.usuario.value;
    let pwd = this.formLogin.controls.clave.value;
    if (uname == '' || pwd == '') {
      alert('Por favor ingrese su cuenta de usuario y su clave de acceso');
      return;
    }
    var objParam = {
      "emp_correl": 1,
      "suc_correl": 1,
      "usuario": this.formLogin.controls.usuario.value,//"Admin",
      "clave": this.formLogin.controls.clave.value,//"0"
    };
    this.srvLogeo.login(objParam).subscribe((data: any) => {
      console.log("Usuarios:",data);
      this.arrayData = data.datos;
      console.log("ARRAY-DATOS", this.arrayData);
      if (this.arrayData.length > 0) {
        const username = this.formLogin.controls.usuario.value ?? '';
        localStorage.setItem('usuario', username);
        localStorage.setItem('nombreusuario', this.arrayData[0].nombrecompleto);
        this.router.navigate([Urls.DASHBOARD]); // redirige al menú

      } else {
        alert("no pudo logearse");
      }
    })

  }

}

