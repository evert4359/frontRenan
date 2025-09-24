import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ProcesoService {
  private readonly baseUrl:string = environment.baseUrl;

  constructor(private http: HttpClient) { }

  dashboard_opciones(fechaInicio: string, fechaFin: string ){
    const params = new HttpParams()
    .set('pfinicio', fechaInicio)
    .set('pffin', fechaFin);
    return this.http.get(`${this.baseUrl}/Dashboard_Web/dashboard_opciones`,{ params });
  }

  programacion_web(paramsData: {
    pidruta: number,
    pfinicio: string,
    pffin: string,
    pidpersonal: number,
    popcion: number,
    pageNumber: number,
    pageSize: number
  }) {
    const params = new HttpParams()
      .set('pidruta', paramsData.pidruta.toString())
      .set('pfinicio', paramsData.pfinicio)
      .set('pffin', paramsData.pffin)
      .set('pidpersonal', paramsData.pidpersonal.toString())
      .set('popcion', paramsData.popcion.toString())
      .set('pageNumber', paramsData.pageNumber.toString())
      .set('pageSize', paramsData.pageSize.toString());

    return this.http.get(`${this.baseUrl}/RutaProgramacion/programacion_web`, { params });
  }

  reparto_report_web(paramsData: {
    prrep_idruta: number,
    prrep_cod_vende: number,
    pfinicio: string,
    pffin: string,
    pplacarodaje: number,
    pidchofer: number,
    prrep_idestado: number,
    pageNumber: number,
    pageSize: number
  }) {
    const params = new HttpParams()
      .set('prrep_idruta', paramsData.prrep_idruta.toString())
      .set('prrep_cod_vende', paramsData.prrep_cod_vende.toString())
      .set('pfinicio', paramsData.pfinicio)
      .set('pffin', paramsData.pffin)
      .set('pplacarodaje', paramsData.pplacarodaje.toString())
      .set('pidchofer', paramsData.pidchofer.toString())
      .set('prrep_idestado', paramsData.prrep_idestado.toString())
      .set('pageNumber', paramsData.pageNumber.toString())
      .set('pageSize', paramsData.pageSize.toString());

    return this.http.get(`${this.baseUrl}/RutaReparto/reparto_report_web`, { params });
  }


  dashboard_grafico() {
    return this.http.get(`${this.baseUrl}/Dashboard_Web/dashboard_grafico`);
  }


  // -----FILTROS COMBOS-----------

  filtrar_canales(fechaInicio: string, fechaFin: string ){
    const params = new HttpParams()
    .set('pfinicio', fechaInicio)
    .set('pffin', fechaFin);
    return this.http.get(`${this.baseUrl}/Filtros_Web/listar_servicios`,{ params });
  }

  filtrar_supervisor(paramsData:{pfinicio: string, pffin: string,
    pidservicio: number}
  ){
    const params = new HttpParams()
    .set('pfinicio', paramsData.pfinicio)
    .set('pffin', paramsData.pffin)
    .set('pidservicio',paramsData.pidservicio);
    return this.http.get(`${this.baseUrl}/Filtros_Web/listar_supervisor`,{ params });
  }


  filtrar_zonas(paramsData:{pfinicio: string, pffin: string,pidservicio: number,
    pidchofer:number,prrep_cod_ruta:number }){
    const params = new HttpParams()
    .set('pfinicio', paramsData.pfinicio)
    .set('pffin', paramsData.pffin)
    .set('pidservicio',paramsData.pidservicio)
    .set('pidchofer',paramsData.pidchofer)
    .set('prrep_cod_ruta',paramsData.prrep_cod_ruta);
    return this.http.get(`${this.baseUrl}/Filtros_Web/listar_zonas`,{ params });
  }

  filtrar_rutas(paramsData:{pfinicio: string, pffin: string,pidservicio: number,pidchofer:number }){
    const params = new HttpParams()
    .set('pfinicio', paramsData.pfinicio)
    .set('pffin', paramsData.pffin)
    .set('pidservicio',paramsData.pidservicio)
    .set('pidchofer',paramsData.pidchofer);
    return this.http.get(`${this.baseUrl}/Filtros_Web/listar_rutas`,{ params });
  }

  filtrar_choferes(paramsData:{pfinicio: string, pffin: string,pidservicio: number}){
    const params = new HttpParams()
    .set('pfinicio', paramsData.pfinicio)
    .set('pffin', paramsData.pffin)
    .set('pidservicio',paramsData.pidservicio);
    return this.http.get(`${this.baseUrl}/Filtros_Web/listar_choferes`,{ params });
  }

  filtrar_vendedor(paramsData:{pfinicio: string, pffin: string,pidservicio: number }){
    const params = new HttpParams()
    .set('pfinicio', paramsData.pfinicio)
    .set('pffin', paramsData.pffin)
    .set('pidservicio',paramsData.pidservicio);
    return this.http.get(`${this.baseUrl}/Filtros_Web/listar_vendedores`,{ params });
  }


  filtrar_cabecera_dashboard2(paramsData:{pfinicio: string, pffin: string,pidservicio: number,
    pidchofer:number,pidvehiculo:number,prrep_cod_ruta:number,
    prrep_zona:number,prrep_cod_vende:number }){
    const params = new HttpParams()
    .set('pfinicio', paramsData.pfinicio)
    .set('pffin', paramsData.pffin)
    .set('pidservicio',paramsData.pidservicio)
    .set('pidchofer',paramsData.pidchofer)
    .set('pidvehiculo',paramsData.pidvehiculo)
    .set('prrep_cod_ruta',paramsData.prrep_cod_ruta)
    .set('prrep_zona',paramsData.prrep_zona)
    .set('prrep_cod_vende',paramsData.prrep_cod_vende);
    return this.http.get(`${this.baseUrl}/Dashboard2_Web_Cab/dashboard2_web_cab`,{ params });
  }


  filtrar_grafico_dashboard2(paramsData:{pfinicio: string, pffin: string,pidservicio: number,
    pidchofer:number,pidvehiculo:number,prrep_cod_ruta:number,
    prrep_zona:number,prrep_cod_vende:number,popcion:number }){
      debugger;
    const params = new HttpParams()
    .set('pfinicio', paramsData.pfinicio)
    .set('pffin', paramsData.pffin)
    .set('pidservicio',paramsData.pidservicio)
    .set('pidchofer',paramsData.pidchofer)
    .set('pidvehiculo',paramsData.pidvehiculo)
    .set('prrep_cod_ruta',paramsData.prrep_cod_ruta)
    .set('prrep_zona',paramsData.prrep_zona)
    .set('prrep_cod_vende',paramsData.prrep_cod_vende)
    .set('popcion',paramsData.popcion);
    return this.http.get(`${this.baseUrl}/Dashboard2_Web/dashboard2_web`,{ params });
  }


}



