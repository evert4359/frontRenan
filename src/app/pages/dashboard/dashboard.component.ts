import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { ProcesoService } from 'src/app/services/proceso.service';
import {
  Chart,
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

Chart.register(BarController, BarElement, CategoryScale, LinearScale, Title, Tooltip, Legend);



@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styles: [
  ]
})
export class DashboardComponent implements OnInit, AfterViewInit {

  @ViewChild('myChart') myChartRef!: ElementRef<HTMLCanvasElement>;
  chart!: Chart;

  opcionesDashboard: any;

  entregados: number = 0;
  noentregados: number = 0;
  pedido: number = 0;
  rutas: number = 0;



  dashboardBars: any = [];
  piesLabel: string[] = [];
  entregadosData: any = [];
  noEntregadosData: any = [];

  constructor(private srvProceso: ProcesoService) { }

  ngOnInit(): void {
    this.dashboardOpciones();
  }

  dashboardOpciones() {
    let value = new Date(Date.now());
    var day = `${(value.getDate())}`.padStart(2,'0');
    var month = `${(value.getMonth()+1)}`.padStart(2,'0');
    var year = value.getFullYear();

    const fechaInicio = year + "-" + month + "-" + day;//'2025-08-01';
    const fechaFin = year + "-" + month + "-" + day;//'2025-08-09';
    this.srvProceso.dashboard_opciones(fechaInicio, fechaFin).subscribe({
      next: (data) => {
        this.opcionesDashboard = data;
        this.entregados = this.opcionesDashboard.datos[0].total_entregados;
        this.noentregados = this.opcionesDashboard.datos[0].total_noentregados;
        this.pedido = this.opcionesDashboard.datos[0].total_pedido;
        this.rutas = this.opcionesDashboard.datos[0].total_rutas;
      },
      error: (err) => {
        console.error('Error al obtener opciones del dashboard:', err);
      }
    });
  }


  ngAfterViewInit(): void {
    this.dashboardBars = [];
    this.piesLabel = [];
    this.entregadosData = [];
    this.noEntregadosData = [];

    this.srvProceso.dashboard_grafico().subscribe({
      next: (data) => {
        this.dashboardBars = data;
        this.piesLabel =this.dashboardBars.mesnombre.slice();
        this.entregadosData = this.dashboardBars.entregados.slice();
        this.noEntregadosData = this.dashboardBars.noentregados.slice();

        console.log("PIESLABELS:", this.piesLabel);

        const ctx = this.myChartRef.nativeElement.getContext('2d');

        if (ctx) {
          this.chart = new Chart(ctx, {
            type: 'bar',
            data: {
              labels: this.piesLabel,//["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Setiembre","Octubre","Nobiembre","Diciembre"],
              datasets: [
                {
                  label: "Entregados",
                  data: this.entregadosData, //[10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120],
                  borderColor: "rgb(62,149,205)",
                  backgroundColor: "rgba(62,149,205,0.8)", // Más opaco
                  borderWidth: 2
                },
                {
                  label: "No Entregados",
                  data: this.noEntregadosData,// [5, 15, 30, 35, 40, 50, 60, 70, 80, 90, 100, 110],
                  borderColor: "rgb(60,186,159)",
                  backgroundColor: "rgba(60,186,159,0.8)", // Más opaco
                  borderWidth: 2
                }
              ]
            },
            options: {
              responsive: true,
              maintainAspectRatio: false
            }
          });
        }

      },
      error: (err) => {
        console.error('Error al obtener opciones del dashboard:', err);
      }
    });


  }


}



