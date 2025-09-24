import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { ProcesoService } from 'src/app/services/proceso.service';
import ChartDataLabels from 'chartjs-plugin-datalabels';

import {
  Chart,
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend,
  ArcElement, PieController
} from 'chart.js';

Chart.register(BarController, BarElement, CategoryScale, LinearScale, Title, Tooltip, Legend,
  ArcElement, PieController, ChartDataLabels);



@Component({
  selector: 'app-dashboarddos',
  templateUrl: './dashboarddos.component.html',
  styleUrls: ['./dashboarddos.component.css']
})
export class DashboarddosComponent implements OnInit, AfterViewInit {

  @ViewChild('myChartChofer') myChartRefChofer!: ElementRef<HTMLCanvasElement>;
  chartChofer!: Chart;

  @ViewChild('myChartRuta') myChartRefRuta!: ElementRef<HTMLCanvasElement>;
  chartRuta!: Chart;

  @ViewChild('myChartZona') myChartRefZona!: ElementRef<HTMLCanvasElement>;
  chartZona!: Chart;

  @ViewChild('myChartEstado') myChartRefEstado!: ElementRef<HTMLCanvasElement>;
  chartEstado!: Chart;

  @ViewChild('myChartMotivo') myChartRefMotivo!: ElementRef<HTMLCanvasElement>;
  chartMotivo!: Chart;

  @ViewChild('myChartMotivoDos') myChartRefMotivoDos!: ElementRef<HTMLCanvasElement>;
  chartMotivoDos!: Chart;

  opcionesDashboardDos: any;
  entregado: number = 0;
  no_entregado: number = 0;
  entrega_parcial: number = 0;
  total: number = 0;
  porcentaje: number = 0;
  monto: number = 0;

  opcionUno: any = [];
  opcionDos: any = [];
  opcionTres: any = [];
  opcionCuatro: any = [];
  opcionCinco: any = [];
  opcionSeis: any = [];

  choferLabel: any = [];
  choferTotal: any = [];

  rutaLabel: any = [];
  rutaTotal: any = [];

  zonaLabel: any = [];
  zonaTotal: any = [];

  estadoLabel: any = [];
  estadoTotal: any = [];

  motivoLabel: any = [];
  motivoTotal: any = [];

  motivoDosLabel: any = [];
  motivoDosTotal: any = [];

  vFechaActual: any;
  listCanal: any = [];
  listSupervisor: any = [];
  listZona: any = [];
  listRuta: any = [];
  listChofer: any = [];
  listVendedor: any = [];

  constructor(private frmB: FormBuilder, private srvProceso: ProcesoService) { }


  public formDashboard2 = this.frmB.group({
    canalId: new FormControl(-1, Validators.required),
    supervisorId: new FormControl(-1, Validators.required),
    zonaId: new FormControl(0, Validators.required),
    rurtaId: new FormControl(0, Validators.required),
    choferId: new FormControl(-1, Validators.required),
    vendedorId: new FormControl(0, Validators.required),
    fechaInicio: new FormControl("", Validators.required),
    fechaFin: new FormControl("", Validators.required),
  });

  ngOnInit(): void {
    this.onFechaActual();
    this.graficoCabecera();
    this.changeFiltrarCombos();

  }

  onFechaActual() {
    let value = new Date(Date.now());
    var day = `${(value.getDate())}`.padStart(2, '0');
    var month = `${(value.getMonth() + 1)}`.padStart(2, '0');
    var year = value.getFullYear();
    this.vFechaActual = year + "-" + month + "-" + day;
    this.formDashboard2.controls.fechaInicio.setValue(this.vFechaActual);
    this.formDashboard2.controls.fechaFin.setValue(this.vFechaActual);
  }

  changeFiltrarCombos() {
    this.filtro_canal();
    this.filtro_supervisor();
    this.filtro_zona();
    this.filtro_ruta();
    this.filtro_chofer();
    this.filtro_vendedor();
  }

  filtro_canal() {
    let fechInicio = this.formDashboard2.controls.fechaInicio.value?.toString() ?? '';
    let fechFin = this.formDashboard2.controls.fechaFin.value?.toString() ?? '';

    this.srvProceso.filtrar_canales(fechInicio, fechFin).subscribe({
      next: (data: any) => {
        this.listCanal = data.datos;
      },
      error: (err) => {
        console.error('Error al obtener opciones del dashboard:', err);
      }
    });
  }


  filtro_supervisor() {
    //const vIdServicio: number = event.target.value;
    const paramsData = {
      pfinicio: this.formDashboard2.controls.fechaInicio.value?.toString() ?? '',
      pffin: this.formDashboard2.controls.fechaFin.value?.toString() ?? '',
      pidservicio: parseInt(this.formDashboard2.controls.canalId.value?.toString() ?? '0', 10), //-1 canalId
    };
    this.srvProceso.filtrar_supervisor(paramsData).subscribe({
      next: (data: any) => {
        this.listSupervisor = data.datos;
      },
      error: (err) => {
        console.error('Error al obtener opciones del dashboard:', err);
      }
    });
  }


  filtro_zona() {
    //const vIdServicio:number = event.target.value;
    const paramsData = {
      pfinicio: this.formDashboard2.controls.fechaInicio.value?.toString() ?? '',
      pffin: this.formDashboard2.controls.fechaFin.value?.toString() ?? '',
      pidservicio: parseInt(this.formDashboard2.controls.canalId.value?.toString() ?? '0', 10), // -1,
      pidchofer: parseInt(this.formDashboard2.controls.choferId.value?.toString() ?? '0', 10),//-1,//choferId
      prrep_cod_ruta: parseInt(this.formDashboard2.controls.rurtaId.value?.toString() ?? '0', 10),//0 //rurtaId
    };
    this.srvProceso.filtrar_zonas(paramsData).subscribe({
      next: (data: any) => {
        this.listZona = data.datos;
      },
      error: (err) => {
        console.error('Error al obtener opciones del dashboard:', err);
      }
    });
  }
  filtro_ruta() {
    //const vIdServicio:number = event.target.value;
    const paramsData = {
      pfinicio: this.formDashboard2.controls.fechaInicio.value?.toString() ?? '',
      pffin: this.formDashboard2.controls.fechaFin.value?.toString() ?? '',
      pidservicio: parseInt(this.formDashboard2.controls.canalId.value?.toString() ?? '0', 10), // -1,
      pidchofer: parseInt(this.formDashboard2.controls.choferId.value?.toString() ?? '0', 10),//-1,//choferId
    };
    this.srvProceso.filtrar_rutas(paramsData).subscribe({
      next: (data: any) => {
        this.listRuta = data.datos;
      },
      error: (err) => {
        console.error('Error al obtener opciones del dashboard:', err);
      }
    });
  }
  filtro_chofer() {
    const paramsData = {
      pfinicio: this.formDashboard2.controls.fechaInicio.value?.toString() ?? '',
      pffin: this.formDashboard2.controls.fechaFin.value?.toString() ?? '',
      pidservicio: parseInt(this.formDashboard2.controls.canalId.value?.toString() ?? '0', 10), // -1,
    };
    this.srvProceso.filtrar_choferes(paramsData).subscribe({
      next: (data: any) => {
        this.listChofer = data.datos;
      },
      error: (err) => {
        console.error('Error al obtener opciones del dashboard:', err);
      }
    });
  }
  filtro_vendedor() {
    const paramsData = {
      pfinicio: this.formDashboard2.controls.fechaInicio.value?.toString() ?? '',
      pffin: this.formDashboard2.controls.fechaFin.value?.toString() ?? '',
      pidservicio: parseInt(this.formDashboard2.controls.canalId.value?.toString() ?? '0', 10), // -1,
    };
    this.srvProceso.filtrar_vendedor(paramsData).subscribe({
      next: (data: any) => {
        this.listVendedor = data.datos;
      },
      error: (err) => {
        console.error('Error al obtener opciones del dashboard:', err);
      }
    });
  }


  graficoCabecera() {
    console.log("Consulta de graficos");
    const paramsData = {
      pfinicio: this.formDashboard2.controls.fechaInicio.value?.toString() ?? '',
      pffin: this.formDashboard2.controls.fechaFin.value?.toString() ?? '',
      pidservicio: parseInt(this.formDashboard2.controls.canalId.value?.toString() ?? '0', 10), // -1,//-1,
      pidchofer: parseInt(this.formDashboard2.controls.choferId.value?.toString() ?? '0', 10),//-1,//choferId//-1,
      pidvehiculo: -1,
      prrep_cod_ruta: parseInt(this.formDashboard2.controls.rurtaId.value?.toString() ?? '0', 10),//0,//rurtaId
      prrep_zona: parseInt(this.formDashboard2.controls.zonaId.value?.toString() ?? '0', 10),//0, zonaId
      prrep_cod_vende: parseInt(this.formDashboard2.controls.vendedorId.value?.toString() ?? '0', 10),//0
    };
    this.srvProceso.filtrar_cabecera_dashboard2(paramsData).subscribe({
      next: (data: any) => {
        this.opcionesDashboardDos = data;
        this.entregado = this.opcionesDashboardDos.datos[0].entregado;
        this.no_entregado = this.opcionesDashboardDos.datos[0].no_entregado;
        this.entrega_parcial = this.opcionesDashboardDos.datos[0].entrega_parcial;
        this.total = this.opcionesDashboardDos.datos[0].total;
        this.porcentaje = this.opcionesDashboardDos.datos[0].porcentaje;
        this.monto = this.opcionesDashboardDos.datos[0].monto;
      },
      error: (err) => {
        console.error('Error al obtener opciones del dashboard:', err);
      }
    });
    this.graficoOpciones();
    console.log("Gnera Opciones de grafico");
  }


  graficoOpciones() {
    this.graficoOpcionChofer();//chofer
    this.graficoOpcionRuta();
    this.graficoOpcionZona();
    this.graficoOpcionEstado();
    this.graficoOpcionMotivo();
    this.graficoOpcionMotivoDos();
  }


  graficoOpcionChofer() {
    this.choferLabel = [];
    this.choferTotal = [];
    this.opcionUno = [];
    const paramsData = {
      pfinicio: this.formDashboard2.controls.fechaInicio.value?.toString() ?? '',
      pffin: this.formDashboard2.controls.fechaFin.value?.toString() ?? '',
      pidservicio: parseInt(this.formDashboard2.controls.canalId.value?.toString() ?? '0', 10), // -1,
      pidchofer: parseInt(this.formDashboard2.controls.choferId.value?.toString() ?? '0', 10),//-1,
      pidvehiculo: -1,
      prrep_cod_ruta: parseInt(this.formDashboard2.controls.rurtaId.value?.toString() ?? '0', 10),//0,
      prrep_zona: parseInt(this.formDashboard2.controls.zonaId.value?.toString() ?? '0', 10),//0,
      prrep_cod_vende: parseInt(this.formDashboard2.controls.vendedorId.value?.toString() ?? '0', 10),//0,
      popcion: 1
    };
    this.srvProceso.filtrar_grafico_dashboard2(paramsData).subscribe({
      next: (data: any) => {
        console.log(data.datos);
        this.opcionUno = data.datos;
        console.log("GraficoChofer", this.opcionUno);
        if (this.opcionUno != null) {
          for (let i = 0; i < this.opcionUno.length; i++) {
            this.choferLabel.push(this.opcionUno[i].chofer);
            this.choferTotal.push(this.opcionUno[i].total);
          }

          const ctx = this.myChartRefChofer.nativeElement.getContext('2d');
          if (ctx) {
            if (this.chartChofer) {
              this.chartChofer.destroy(); // 🔥 Destruye el gráfico anterior
            }
            this.chartChofer = new Chart(ctx, {
              type: 'bar',
              data: {
                labels: this.choferLabel,//["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Setiembre","Octubre","Nobiembre","Diciembre"],
                datasets: [
                  {
                    //label: "",
                    data: this.choferTotal, //[10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120],
                    borderColor: "#8d5df8",
                    backgroundColor: "#8d5df8", // Más opaco
                    borderWidth: 2
                  }
                ]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    display: false
                  },
                  datalabels: {
                    color: '#000', // Color negro
                    anchor: 'center',
                    align: 'center',
                    font: {
                      family: 'Arial',
                      size: 8,
                      weight: 'bold'
                    }
                  }
                }
              }
            });
          }
        }
      },
      error: (err) => {
        console.error('Error al obtener opciones del dashboard:', err);
      }
    });
  }

  graficoOpcionRuta() {
    this.rutaLabel = [];
    this.rutaTotal = [];
    this.opcionDos = [];
    const paramsData = {
      pfinicio: this.formDashboard2.controls.fechaInicio.value?.toString() ?? '',
      pffin: this.formDashboard2.controls.fechaFin.value?.toString() ?? '',
      pidservicio: parseInt(this.formDashboard2.controls.canalId.value?.toString() ?? '0', 10),//-1
      pidchofer: parseInt(this.formDashboard2.controls.choferId.value?.toString() ?? '0', 10),//-1,
      pidvehiculo: -1,
      prrep_cod_ruta: parseInt(this.formDashboard2.controls.rurtaId.value?.toString() ?? '0', 10),//0,
      prrep_zona: parseInt(this.formDashboard2.controls.zonaId.value?.toString() ?? '0', 10),//0,
      prrep_cod_vende: parseInt(this.formDashboard2.controls.vendedorId.value?.toString() ?? '0', 10),//0,
      popcion: 2
    };
    console.log("ParametrosRuta:",paramsData),
    this.srvProceso.filtrar_grafico_dashboard2(paramsData).subscribe({
      next: (data: any) => {
        console.log(data.datos);
        this.opcionDos = data.datos;
        console.log("GraficoChofer", this.opcionDos);
        if (this.opcionDos != null) {
          for (let i = 0; i < this.opcionDos.length; i++) {
            this.rutaLabel.push(this.opcionDos[i].ruta);
            this.rutaTotal.push(this.opcionDos[i].total);
          }

          const ctx = this.myChartRefRuta.nativeElement.getContext('2d');
          if (ctx) {
            if (this.chartRuta) {
              this.chartRuta.destroy(); // 🔥 Destruye el gráfico anterior
            }
            this.chartRuta = new Chart(ctx, {
              type: 'bar',
              data: {
                labels: this.rutaLabel,//["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Setiembre","Octubre","Nobiembre","Diciembre"],
                datasets: [
                  {
                    //label: "",
                    data: this.rutaTotal, //[10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120],
                    borderColor: "#16b785",
                    backgroundColor: "#16b785", // Más opaco
                    borderWidth: 2
                  }
                ]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    display: false
                  },
                  datalabels: {
                    color: '#000', // Color negro
                    anchor: 'center',
                    align: 'center',
                    font: {
                      family: 'Arial',
                      size: 8,
                      weight: 'bold'
                    }
                  }
                }
              }
            });
          }
        }
      },
      error: (err) => {
        console.error('Error al obtener opciones del dashboard:', err);
      }
    });
  }

  graficoOpcionZona() {
    this.zonaLabel = [];
    this.zonaTotal = [];
    this.opcionTres = [];
    const paramsData = {
      pfinicio: this.formDashboard2.controls.fechaInicio.value?.toString() ?? '',
      pffin: this.formDashboard2.controls.fechaFin.value?.toString() ?? '',
      pidservicio: parseInt(this.formDashboard2.controls.canalId.value?.toString() ?? '0', 10),//-1
      pidchofer: parseInt(this.formDashboard2.controls.choferId.value?.toString() ?? '0', 10),//-1,
      pidvehiculo: -1,
      prrep_cod_ruta: parseInt(this.formDashboard2.controls.rurtaId.value?.toString() ?? '0', 10),//0,
      prrep_zona: parseInt(this.formDashboard2.controls.zonaId.value?.toString() ?? '0', 10),//0,
      prrep_cod_vende: parseInt(this.formDashboard2.controls.vendedorId.value?.toString() ?? '0', 10),//0,
      popcion: 3
    };
    this.srvProceso.filtrar_grafico_dashboard2(paramsData).subscribe({
      next: (data: any) => {
        console.log(data.datos);
        this.opcionTres = data.datos;
        console.log("GraficoChofer", this.opcionTres);
        if (this.opcionDos != null) {
          for (let i = 0; i < this.opcionTres.length; i++) {
            this.zonaLabel.push(this.opcionTres[i].zona);
            this.zonaTotal.push(this.opcionTres[i].total);
          }
          var barColors = ["#0fba85", "#f04440", "#f79f0a", "red", "green", "blue", "orange", "brown"];
          const ctx = this.myChartRefZona.nativeElement.getContext('2d');
          if (ctx) {
            if (this.chartZona) {
              this.chartZona.destroy(); // 🔥 Destruye el gráfico anterior
            }
            this.chartZona = new Chart(ctx, {
              type: 'bar',
              data: {
                labels: this.zonaLabel,//["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Setiembre","Octubre","Nobiembre","Diciembre"],
                datasets: [
                  {
                    //label: "",
                    data: this.zonaTotal, //[10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120],
                    borderColor: barColors,//"#f79f0a",
                    backgroundColor: barColors,//"#f79f0a", // Más opaco
                    borderWidth: 2
                  }
                ]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    display: false
                  },

                  datalabels: {
                    color: '#000', // Color negro
                    anchor: 'center',
                    align: 'center',
                    font: {
                      family: 'Arial',
                      size: 8,
                      weight: 'bold'
                    }
                  }


                }
              }
            });
          }
        }
      },
      error: (err) => {
        console.error('Error al obtener opciones del dashboard:', err);
      }
    });
  }

  graficoOpcionEstado() {
    this.estadoLabel = [];
    this.estadoTotal = [];
    this.opcionCuatro = [];

    const paramsData = {
      pfinicio: this.formDashboard2.controls.fechaInicio.value?.toString() ?? '',
      pffin: this.formDashboard2.controls.fechaFin.value?.toString() ?? '',
      pidservicio: parseInt(this.formDashboard2.controls.canalId.value?.toString() ?? '0', 10),//-1
      pidchofer: parseInt(this.formDashboard2.controls.choferId.value?.toString() ?? '0', 10),//-1,
      pidvehiculo: -1,
      prrep_cod_ruta: parseInt(this.formDashboard2.controls.rurtaId.value?.toString() ?? '0', 10),//0,
      prrep_zona: parseInt(this.formDashboard2.controls.zonaId.value?.toString() ?? '0', 10),//0,
      prrep_cod_vende: parseInt(this.formDashboard2.controls.vendedorId.value?.toString() ?? '0', 10),//0,
      popcion: 4
    };

    this.srvProceso.filtrar_grafico_dashboard2(paramsData).subscribe({
      next: (data: any) => {
        console.log(data.datos);
        this.opcionCuatro = data.datos;
        console.log("GraficoEstado", this.opcionCuatro);

        if (this.opcionCuatro != null) {
          for (let i = 0; i < this.opcionCuatro.length; i++) {
            this.estadoLabel.push(this.opcionCuatro[i].estado);
            this.estadoTotal.push(this.opcionCuatro[i].total);
          }

          const ctx = this.myChartRefEstado.nativeElement.getContext('2d');
          if (ctx) {
            if (this.chartEstado) {
              this.chartEstado.destroy(); // 🔥 Destruye el gráfico anterior
            }
            this.chartEstado = new Chart(ctx, {
              type: 'pie',
              data: {
                labels: this.estadoLabel,
                datasets: [
                  {
                    data: this.estadoTotal,
                    backgroundColor: [
                      '#f59e0b',//parcial
                      '#10b981',//ENTREGADO
                      '#ef4444'//NO ENTREGADO
                    ],
                    borderColor: 'rgba(255, 255, 255, 1)', // Opcional, color del borde
                    borderWidth: 1 // Opcional, ancho del borde
                  }
                ]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    position: 'right'
                  },
                  tooltip: {
                    callbacks: {
                      label: function (context) {
                        const label = context.label || '';
                        const value = context.raw || 0;
                        return `${label}: ${value}`;
                      }
                    }
                  },
                  datalabels: {
                    color: '#000',
                    font: {
                      weight: 'bold',
                      size: 14
                    },
                    anchor: 'center',     // Posición del texto
                    align: 'center',      // Alineación dentro del segmento
                    formatter: (value: number) => value // Muestra el valor directamente
                  }

                }
              }
            });
          }
        }
      },
      error: (err) => {
        console.error('Error al obtener opciones del dashboard:', err);
      }
    });
  }

  /*
    graficoOpcionMotivo() {
      this.motivoLabel = [];
      this.motivoTotal = [];
      this.opcionCinco = [];

      const paramsData = {
        pfinicio: this.formDashboard2.controls.fechaInicio.value?.toString() ?? '',
        pffin: this.formDashboard2.controls.fechaFin.value?.toString() ?? '',
        pidservicio: parseInt(this.formDashboard2.controls.canalId.value?.toString() ?? '0', 10),//-1
        pidchofer: parseInt(this.formDashboard2.controls.choferId.value?.toString() ?? '0', 10),//-1,
        pidvehiculo: -1,
        prrep_cod_ruta: parseInt(this.formDashboard2.controls.rurtaId.value?.toString() ?? '0', 10),//0,
        prrep_zona: parseInt(this.formDashboard2.controls.zonaId.value?.toString() ?? '0', 10),//0,
        prrep_cod_vende: parseInt(this.formDashboard2.controls.vendedorId.value?.toString() ?? '0', 10),//0,
        popcion: 5
      };

      this.srvProceso.filtrar_grafico_dashboard2(paramsData).subscribe({
        next: (data: any) => {
          console.log(data.datos);
          this.opcionCinco = data.datos;
          console.log("GraficoMotivo", this.opcionCinco);

          if (this.opcionCinco != null) {
            for (let i = 0; i < this.opcionCinco.length; i++) {
              this.motivoLabel.push(this.opcionCinco[i].motivo);
              this.motivoTotal.push(this.opcionCinco[i].total);
            }

            const ctx = this.myChartRefMotivo.nativeElement.getContext('2d');
            if (ctx) {
              this.chartMotivo = new Chart(ctx, {
                type: 'pie',
                data: {
                  labels: this.motivoLabel,
                  datasets: [
                    {
                      data: this.motivoTotal,
                      backgroundColor: [
                        '#10b981',//ENTREGADO
                        '#ef4444',//NO ENTREGADO
                        '#f59e0b'//parcial
                      ],
                      borderColor: 'rgba(255, 255, 255, 1)', // Opcional, color del borde
                      borderWidth: 1 // Opcional, ancho del borde
                    }
                  ]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: {
                      position: 'right'
                    },
                    tooltip: {
                      callbacks: {
                        label: function (context) {
                          const label = context.label || '';
                          const value = context.raw || 0;
                          return `${label}: ${value}`;
                        }
                      }
                    },
                    datalabels: {
                      color: '#fff',
                      font: {
                        weight: 'bold',
                        size: 14
                      },
                      anchor: 'center',     // Posición del texto
                      align: 'center',      // Alineación dentro del segmento
                      formatter: (value: number) => value // Muestra el valor directamente
                    }

                  }
                }
              });
            }
          }
        },
        error: (err) => {
          console.error('Error al obtener opciones del dashboard:', err);
        }
      });
    }
  */


  graficoOpcionMotivo() {
    this.motivoLabel = [];
    this.motivoTotal = [];
    this.opcionCinco = [];

    const generarColoresAleatorios = (cantidad: number): string[] => {
      const colores: string[] = [];
      for (let i = 0; i < cantidad; i++) {
        const r = Math.floor(Math.random() * 200 + 55);
        const g = Math.floor(Math.random() * 200 + 55);
        const b = Math.floor(Math.random() * 200 + 55);
        colores.push(`rgb(${r}, ${g}, ${b})`);
      }
      return colores;
    };

    const paramsData = {
      pfinicio: this.formDashboard2.controls.fechaInicio.value?.toString() ?? '',
      pffin: this.formDashboard2.controls.fechaFin.value?.toString() ?? '',
      pidservicio: parseInt(this.formDashboard2.controls.canalId.value?.toString() ?? '0', 10),
      pidchofer: parseInt(this.formDashboard2.controls.choferId.value?.toString() ?? '0', 10),
      pidvehiculo: -1,
      prrep_cod_ruta: parseInt(this.formDashboard2.controls.rurtaId.value?.toString() ?? '0', 10),
      prrep_zona: parseInt(this.formDashboard2.controls.zonaId.value?.toString() ?? '0', 10),
      prrep_cod_vende: parseInt(this.formDashboard2.controls.vendedorId.value?.toString() ?? '0', 10),
      popcion: 5
    };

    this.srvProceso.filtrar_grafico_dashboard2(paramsData).subscribe({
      next: (data: any) => {
        this.opcionCinco = data.datos;

        if (this.opcionCinco != null) {
          for (let i = 0; i < this.opcionCinco.length; i++) {
            this.motivoLabel.push(this.opcionCinco[i].motivo);
            this.motivoTotal.push(this.opcionCinco[i].total);
          }

          const colores = generarColoresAleatorios(this.opcionCinco.length);

          const ctx = this.myChartRefMotivo.nativeElement.getContext('2d');
          if (ctx) {
            if (this.chartMotivo) {
              this.chartMotivo.destroy(); // 🔥 Destruye el gráfico anterior
            }
            this.chartMotivo = new Chart(ctx, {
              type: 'pie',
              data: {
                labels: this.motivoLabel,
                datasets: [
                  {
                    data: this.motivoTotal,
                    backgroundColor: colores,
                    borderColor: '#ffffff',
                    borderWidth: 2
                  }
                ]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    position: 'right'
                  },
                  tooltip: {
                    callbacks: {
                      label: function (context) {
                        const label = context.label || '';
                        const value = context.raw || 0;
                        return `${label}: ${value}`;
                      }
                    }
                  },
                  datalabels: {
                    color: '#000',
                    font: {
                      weight: 'bold',
                      size: 14
                    },
                    anchor: 'center',
                    align: 'center',
                    formatter: (value: number) => value
                  }
                }
              }
            });
          }
        }
      },
      error: (err) => {
        console.error('Error al obtener opciones del dashboard:', err);
      }
    });
  }


  graficoOpcionMotivoDos() {
    this.motivoDosLabel = [];
    this.motivoDosTotal = [];
    this.opcionSeis = [];

    const generarColoresAleatorios = (cantidad: number): string[] => {
      const colores: string[] = [];
      for (let i = 0; i < cantidad; i++) {
        const r = Math.floor(Math.random() * 200 + 55);
        const g = Math.floor(Math.random() * 200 + 55);
        const b = Math.floor(Math.random() * 200 + 55);
        colores.push(`rgb(${r}, ${g}, ${b})`);
      }
      return colores;
    };

    const paramsData = {
      pfinicio: this.formDashboard2.controls.fechaInicio.value?.toString() ?? '',
      pffin: this.formDashboard2.controls.fechaFin.value?.toString() ?? '',
      pidservicio: parseInt(this.formDashboard2.controls.canalId.value?.toString() ?? '0', 10),
      pidchofer: parseInt(this.formDashboard2.controls.choferId.value?.toString() ?? '0', 10),
      pidvehiculo: -1,
      prrep_cod_ruta: parseInt(this.formDashboard2.controls.rurtaId.value?.toString() ?? '0', 10),
      prrep_zona: parseInt(this.formDashboard2.controls.zonaId.value?.toString() ?? '0', 10),
      prrep_cod_vende: parseInt(this.formDashboard2.controls.vendedorId.value?.toString() ?? '0', 10),
      popcion: 6
    };

    this.srvProceso.filtrar_grafico_dashboard2(paramsData).subscribe({
      next: (data: any) => {
        this.opcionSeis = data.datos;

        if (this.opcionSeis != null) {
          for (let i = 0; i < this.opcionSeis.length; i++) {
            this.motivoDosLabel.push(this.opcionSeis[i].motivo);
            this.motivoDosTotal.push(this.opcionSeis[i].total);
          }

          const colores = generarColoresAleatorios(this.opcionSeis.length);

          const ctx = this.myChartRefMotivoDos.nativeElement.getContext('2d');
          if (ctx) {
            if (this.chartMotivoDos) {
              this.chartMotivoDos.destroy(); // 🔥 Destruye el gráfico anterior
            }
            this.chartMotivoDos = new Chart(ctx, {
              type: 'pie',
              data: {
                labels: this.motivoDosLabel,
                datasets: [
                  {
                    data: this.motivoDosTotal,
                    backgroundColor: colores,
                    borderColor: '#ffffff',
                    borderWidth: 2
                  }
                ]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    position: 'right'
                  },
                  tooltip: {
                    callbacks: {
                      label: function (context) {
                        const label = context.label || '';
                        const value = context.raw || 0;
                        return `${label}: ${value}`;
                      }
                    }
                  },
                  datalabels: {
                    color: '#000',
                    font: {
                      weight: 'bold',
                      size: 14
                    },
                    anchor: 'center',
                    align: 'center',
                    formatter: (value: number) => value
                  }
                }
              }
            });
          }
        }
      },
      error: (err) => {
        console.error('Error al obtener opciones del dashboard:', err);
      }
    });
  }


  /*
    graficoOpcionMotivoDos() {
      this.motivoDosLabel = [];
      this.motivoDosTotal = [];
      this.opcionSeis = [];

      const paramsData = {
        pfinicio: this.formDashboard2.controls.fechaInicio.value?.toString() ?? '',
        pffin: this.formDashboard2.controls.fechaFin.value?.toString() ?? '',
        pidservicio: parseInt(this.formDashboard2.controls.canalId.value?.toString() ?? '0', 10),//-1
        pidchofer: parseInt(this.formDashboard2.controls.choferId.value?.toString() ?? '0', 10),//-1,
        pidvehiculo: -1,
        prrep_cod_ruta: parseInt(this.formDashboard2.controls.rurtaId.value?.toString() ?? '0', 10),//0,
        prrep_zona: parseInt(this.formDashboard2.controls.zonaId.value?.toString() ?? '0', 10),//0,
        prrep_cod_vende: parseInt(this.formDashboard2.controls.vendedorId.value?.toString() ?? '0', 10),//0,
        popcion: 6
      };

      this.srvProceso.filtrar_grafico_dashboard2(paramsData).subscribe({
        next: (data: any) => {
          console.log(data.datos);
          this.opcionSeis = data.datos;
          console.log("GraficoMotivo", this.opcionSeis);

          if (this.opcionSeis != null) {
            for (let i = 0; i < this.opcionSeis.length; i++) {
              this.motivoDosLabel.push(this.opcionSeis[i].motivo);
              this.motivoDosTotal.push(this.opcionSeis[i].total);
            }

            const ctx = this.myChartRefMotivoDos.nativeElement.getContext('2d');
            if (ctx) {
              this.chartMotivoDos = new Chart(ctx, {
                type: 'pie',
                data: {
                  labels: this.motivoDosLabel,
                  datasets: [
                    {
                      data: this.motivoDosTotal,
                      backgroundColor: [
                        '#10b981',//ENTREGADO
                        '#ef4444',//NO ENTREGADO
                        '#f59e0b'//parcial
                      ],
                      borderColor: 'rgba(255, 255, 255, 1)', // Opcional, color del borde
                      borderWidth: 1 // Opcional, ancho del borde
                    }
                  ]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: {
                      position: 'right'
                    },
                    tooltip: {
                      callbacks: {
                        label: function (context) {
                          const label = context.label || '';
                          const value = context.raw || 0;
                          return `${label}: ${value}`;
                        }
                      }
                    },
                    datalabels: {
                      color: '#fff',
                      font: {
                        weight: 'bold',
                        size: 14
                      },
                      anchor: 'center',     // Posición del texto
                      align: 'center',      // Alineación dentro del segmento
                      formatter: (value: number) => value // Muestra el valor directamente
                    }

                  }
                }
              });
            }
          }
        },
        error: (err) => {
          console.error('Error al obtener opciones del dashboard:', err);
        }
      });
    }
  */





  ngAfterViewInit(): void {

  }


}



