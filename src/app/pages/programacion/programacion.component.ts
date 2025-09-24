import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { DataTableDirective } from 'angular-datatables';
import { Subject } from 'rxjs';
import { ProcesoService } from 'src/app/services/proceso.service';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';


@Component({
  selector: 'app-programacion',
  templateUrl: './programacion.component.html',
  styles: [
  ]
})
export class ProgramacionComponent implements AfterViewInit, OnDestroy, OnInit {

  vFechaActual: any;
  minDate = "";
  maxDate = "";
  opcionesData: any;
  listProgramacion: any = [];
  listDetalleReparto: any = [];
  listProgramacionExcel: any = [];

  listRepartoExcel: any = [];


  //-----------Datatables progrmacion--------------------------
  //@ViewChild('dtElement', { static: false })
  @ViewChild(DataTableDirective, { static: false })
  dtElement!: DataTableDirective;
  dtoptions: any = {};//DataTables.Settings = {};
  dtTrigger: Subject<any> = new Subject<any>();



  constructor(private frmB: FormBuilder, private srvProceso: ProcesoService) { }


  public formProgramacion = this.frmB.group({
    fechaInicio: new FormControl("", Validators.required),
    fechaFin: new FormControl("", Validators.required),
  });

  ngOnInit() {
    this.tablaProgramacion();
    this.onFechaActual();
    this.programacionWeb();
  }

  tablaProgramacion() {
    this.dtoptions = {
      pagingType: 'simple_numbers',
      searching: true,
      destroy: true,
      processing: true,
      ordering: false,
      buttons: [
        'columnsToggle',
        'colvis',
        'copy',
        'print',
        'excel',
        {
          text: 'Some button',
          key: '1',
          action: function (e: any, dt: any, node: any, config: any) {
            alert('Button activated');
          }
        }
      ],
      language: {
        searchPlaceholder: 'Criterio de búsqueda',
        paginate: {
          first: 'Primero',
          previous: 'Anterior',
          next: 'Siguiente',
          last: 'Último'
        },
        emptyTable: 'No se encontraron registros',
        info: 'Mostrando _START_ a _END_ de _TOTAL_ registros',
        infoEmpty: 'Mostrando 0 a 0 de 0 registros',
        infoFiltered: '(filtrado de _MAX_ registros totales)',
        zeroRecords: 'No se encontraron registros',
        lengthMenu: 'Mostrar _MENU_ registros',
        search: 'Buscar:'
      }
    };
  }


  ngAfterViewInit(): void {
    this.dtTrigger.next(null);
    //this.dtTriggerDetalle.next(null);

  }

  ngOnDestroy(): void {
    // Do not forget to unsubscribe the event
    this.dtTrigger.unsubscribe();
    //this.dtTriggerDetalle.unsubscribe();
  }

  onFechaActual() {
    let value = new Date(Date.now());
    var day = `${(value.getDate())}`.padStart(2, '0');
    var month = `${(value.getMonth() + 1)}`.padStart(2, '0');
    var year = value.getFullYear();
    this.vFechaActual = year + "-" + month + "-" + day;
    this.formProgramacion.controls.fechaInicio.setValue(this.vFechaActual);
    this.formProgramacion.controls.fechaFin.setValue(this.vFechaActual);
  }


  programacionWeb() {
    const paramsData = {
      pidruta: -1, // ejemplo
      pfinicio: this.formProgramacion.controls.fechaInicio.value?.toString() ?? '',//'2025-08-01',
      pffin: this.formProgramacion.controls.fechaFin.value?.toString() ?? '',//'2025-08-09',
      pidpersonal: -1, // ejemplo
      popcion: 2, // ejemplo
      pageNumber: 1,
      pageSize: 20
    };
    this.srvProceso.programacion_web(paramsData).subscribe({
      next: (data: any) => {
        this.listProgramacion = data.datos;
        if (this.listProgramacion != null) {
          this.dtElement.dtInstance.then((dtInstance: DataTables.Api) => {
            // ---Destroy the table first (Destruye la primera tabla)
            dtInstance.destroy();
            // ---Call the dtTrigger to rerender again (Llame a dtTrigger para volver a renderizar)
            this.dtTrigger.next(null);
          });
        }
      },
      error: (err) => {
        console.error('Error al obtener opciones del dashboard:', err);
      }
    });
  }


  listDetalleRepartoPaginado: any[] = [];
  pageSize = 20;
  currentPage = 1;
  totalPages = 0;


  idRutaProgramacion:number=0;
  detalleReparto(vIdRuta: number) {
    this.idRutaProgramacion=vIdRuta;
    console.log("codigo ruta:", vIdRuta);
    const paramsData = {
      prrep_idruta: vIdRuta,//-1,
      prrep_cod_vende: -1,
      pfinicio: this.formProgramacion.controls.fechaInicio.value?.toString() ?? '',//'2025-08-01',
      pffin: this.formProgramacion.controls.fechaFin.value?.toString() ?? '',//'2025-08-09',,
      pplacarodaje: -1,
      pidchofer: -1,
      prrep_idestado: -1,
      pageNumber: 1,
      pageSize: 10
    };
    this.srvProceso.reparto_report_web(paramsData).subscribe({
      next: (data: any) => {
        this.listDetalleReparto = data.datos;
        this.currentPage = 1;
        this.paginarDetalle(); // 👈 paginamos al recibir datos
        console.log("Programacion:", this.listDetalleReparto);
      },
      error: (err) => {
        console.error('Error al obtener opciones del dashboard:', err);
      }
    });
  }


  paginarDetalle() {
    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;
    this.listDetalleRepartoPaginado = this.listDetalleReparto.slice(start, end);
    this.totalPages = Math.ceil(this.listDetalleReparto.length / this.pageSize);
  }

  cambiarPagina(pagina: number) {
    if (pagina >= 1 && pagina <= this.totalPages) {
      this.currentPage = pagina;
      this.paginarDetalle();
    }
  }


  limpiarModal() {
    //this.listDetalleReparto = [];
  }

  programacionExportarExcel() {
    const paramsData = {
      pidruta: -1, // ejemplo
      pfinicio: this.formProgramacion.controls.fechaInicio.value?.toString() ?? '',//'2025-08-01',
      pffin: this.formProgramacion.controls.fechaFin.value?.toString() ?? '',//'2025-08-09',
      pidpersonal: -1, // ejemplo
      popcion: 2, // ejemplo
      pageNumber: 1,
      pageSize: 20
    };
    this.srvProceso.programacion_web(paramsData).subscribe({
      next: (data: any) => {
        this.listProgramacionExcel = data.datos;
        this.exportarRepartoExcelArchivo();
      },
      error: (err) => {
        console.error('Error al obtener opciones del dashboard:', err);
      }
    });
  }

  exportarRepartoExcelArchivo(): void {
    const fileName = 'programacion_programacion.xlsx';

    // 🔁 Mapeo de datos con encabezados personalizados
    const datosPlano = this.listProgramacionExcel.map((item: any) => ({
      'Nro.Cons': item.idruta,
      'Cod.Reparto': item.rp_codigo,
      'Fecha': item.fecha_proceso,
      'Placa': item.placarodaje,
      'Chofer': item.nomchofer,
      'Movil': item.movil,
      'Servicio': item.nomservicio,
      'Comprobantes': item.nro_comprob,
      'Total': item.monto_total,
      'KM.Salida': item.kmsalida,
      'KM.Llegada': item.kmllegada,
      'H.Salida': item.fhora_salida,
      'H.llegada': item.fhora_llegada,
      'observacion': item.observacion,
    }));

    // 📄 Generación de hoja de Excel
    const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(datosPlano);
    const workbook: XLSX.WorkBook = {
      Sheets: { 'Reparto': worksheet },
      SheetNames: ['Reparto']
    };

    // 📦 Conversión a buffer
    const excelBuffer: any = XLSX.write(workbook, {
      bookType: 'xlsx',
      type: 'array'
    });

    // 💾 Descarga del archivo
    const blob: Blob = new Blob([excelBuffer], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8'
    });
    saveAs(blob, fileName);
  }


  //------EXPORTAR DETALLE A EXCEL
  exportarDetalleRepartoExcel(){
    const paramsData = {
      prrep_idruta: this.idRutaProgramacion,//-1,
      prrep_cod_vende: -1,
      pfinicio: this.formProgramacion.controls.fechaInicio.value?.toString() ?? '',//'2025-08-01',
      pffin: this.formProgramacion.controls.fechaFin.value?.toString() ?? '',//'2025-08-09',,
      pplacarodaje: -1,
      pidchofer: -1,
      prrep_idestado: -1,
      pageNumber: 1,
      pageSize: 10
    };
    this.srvProceso.reparto_report_web(paramsData).subscribe({
      next: (data: any) => {
        this.listRepartoExcel = data.datos;
        console.log("Programacion:", this.listRepartoExcel);
        this.detalleRepartoCabeceraExcel();
      },
      error: (err) => {
        console.error('Error al obtener opciones del dashboard:', err);
      }
    });
  }

  detalleRepartoCabeceraExcel(){
    const fileName = 'detalle_reparto.xlsx';

    // 🔁 Mapeo de datos con encabezados personalizados
    const datosPlano = this.listRepartoExcel.map((item: any) => ({
      'Nro.Cons': item.rrep_idruta,
      'Cod.Repart': item.rrep_cod_ruta,
      'Fecha': item.rrep_fecha_proc,
      'Nro.Pedido': item.rrep_nro_pedido,
      'Cliente': item.rrep_nom_cliente,
      'Direccion': item.rrep_dir_cliente,
      'Telefono': item.rrep_tfn_cliente,
      'Departamento': item.rrep_dir_depart,
      'Provincia': item.rrep_dir_provin,
      'Distrito': item.rrep_dir_distrit,
      'Articulo': item.rrep_descripcion,
      'Cantidad': item.rrep_cantidad,
      'Bultos': item.rrep_nrobultos,
      'Visita': item.rrep_nro_visita,
      'Prioridad': item.rrep_nr_prioridad,
      'Estado': item.rrep_est_desc,
      'Motivo': item.rrep_mot_desc,
      'Responsable': item.rrep_responsable,
      'Observaciones': item.rrep_observacion,
      'Vendedor': item.rrep_nom_vende,
    }));

    // 📄 Generación de hoja de Excel
    const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(datosPlano);
    const workbook: XLSX.WorkBook = {
      Sheets: { 'Reparto': worksheet },
      SheetNames: ['Reparto']
    };

    // 📦 Conversión a buffer
    const excelBuffer: any = XLSX.write(workbook, {
      bookType: 'xlsx',
      type: 'array'
    });

    // 💾 Descarga del archivo
    const blob: Blob = new Blob([excelBuffer], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8'
    });
    saveAs(blob, fileName);
  }

}


