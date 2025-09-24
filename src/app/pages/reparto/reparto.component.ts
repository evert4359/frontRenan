import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { DataTableDirective } from 'angular-datatables';
import { Subject } from 'rxjs';
import { ProcesoService } from 'src/app/services/proceso.service';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';

@Component({
  selector: 'app-reparto',
  templateUrl: './reparto.component.html',
  styles: [
  ]
})
export class RepartoComponent implements AfterViewInit, OnDestroy, OnInit {

  vFechaActual: any;
  minDate = "";
  maxDate = "";
  opcionesData: any;
  listReparto: any = [];
  listRepartoExcel: any = [];

  //-----------Datatables
  @ViewChild(DataTableDirective, { static: false })
  dtElement!: DataTableDirective;
  dtoptions: any = {};//DataTables.Settings = {};
  dtTrigger: Subject<any> = new Subject<any>();

  constructor(private frmB: FormBuilder, private srvProceso: ProcesoService) { }


  public formReparto = this.frmB.group({
    fechaInicio: new FormControl("", Validators.required),
    fechaFin: new FormControl("", Validators.required),
    estadoId: new FormControl(0, Validators.required),
  });

  ngOnInit() {
    this.tablaProgramacion();
    this.onFechaActual();
    this.formReparto.controls.estadoId.setValue(-1);
    this.programacionReparto();
  }

  tablaProgramacion() {
    this.dtoptions = {
      pagingType: 'simple_numbers',
      searching: true,
      destroy: true,
      processing: true,
      ordering: false,
      pageLength: 10,
      autoWidth: true,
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
  }

  ngOnDestroy(): void {
    // Do not forget to unsubscribe the event
    this.dtTrigger.unsubscribe();
  }

  onFechaActual() {
    let value = new Date(Date.now());
    var day = `${(value.getDate())}`.padStart(2, '0');
    var month = `${(value.getMonth() + 1)}`.padStart(2, '0');
    var year = value.getFullYear();
    this.vFechaActual = year + "-" + month + "-" + day;
    this.formReparto.controls.fechaInicio.setValue(this.vFechaActual);
    this.formReparto.controls.fechaFin.setValue(this.vFechaActual);
  }

  programacionReparto() {
    const paramsData = {
      prrep_idruta: -1,
      prrep_cod_vende: -1,
      pfinicio: this.formReparto.controls.fechaInicio.value?.toString().slice(0, 10) ?? '',//'2025-08-01',
      pffin: this.formReparto.controls.fechaFin.value?.toString().slice(0, 10) ?? '',//'2025-08-09',,
      pplacarodaje: -1,
      pidchofer: -1,
      prrep_idestado: Number(this.formReparto.controls.estadoId.value),//-1,
      pageNumber: 1,
      pageSize: 10
    };
    this.listReparto=[];
    this.srvProceso.reparto_report_web(paramsData).subscribe({
      next: (data: any) => {
        this.listReparto = data.datos;
        console.log("Programacion:", this.listReparto);
        if (this.listReparto != null) {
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


  exportarRepartoExcel() {
    const paramsData = {
      prrep_idruta: -1,
      prrep_cod_vende: -1,
      pfinicio: this.formReparto.controls.fechaInicio.value?.toString() ?? '',//'2025-08-01',
      pffin: this.formReparto.controls.fechaFin.value?.toString() ?? '',//'2025-08-09',,
      pplacarodaje: -1,
      pidchofer: -1,
      prrep_idestado: Number(this.formReparto.controls.estadoId.value),//-1,
      pageNumber: 1,
      pageSize: 10
    };
    this.srvProceso.reparto_report_web(paramsData).subscribe({
      next: (data: any) => {
        this.listRepartoExcel = data.datos;
        console.log("Programacion:", this.listRepartoExcel);
        this.exportarRepartoExcelArchivo_V2();
      },
      error: (err) => {
        console.error('Error al obtener opciones del dashboard:', err);
      }
    });
  }



  exportarRepartoExcelArchivo_V2(): void {
    const fileName = 'reporte_reparto.xlsx';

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


  /*
  exportarRepartoExcelArchivo(): void {
    const fileName = 'reporte_reparto.xlsx';
    const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(this.listRepartoExcel);
    const workbook: XLSX.WorkBook = {
      Sheets: { 'Reparto': worksheet },
      SheetNames: ['Reparto']
    };

    const excelBuffer: any = XLSX.write(workbook, {
      bookType: 'xlsx',
      type: 'array'
    });

    const blob: Blob = new Blob([excelBuffer], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8'
    });
    saveAs(blob, fileName);
  }
    */

}






