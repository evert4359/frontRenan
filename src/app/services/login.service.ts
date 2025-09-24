import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  private readonly baseUrl:string = environment.baseUrl;

  constructor(private http: HttpClient) { }
  login(objParam:any){
    debugger;
    return this.http.post(`${this.baseUrl}/Login/login`,objParam);
  }

}



