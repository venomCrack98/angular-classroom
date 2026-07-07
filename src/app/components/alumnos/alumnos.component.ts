import { Component } from '@angular/core';
import { AlumnoService } from '../../services/alumno.service';
import { Alumno } from '../../models/alumno';

@Component({
  selector: 'app-alumnos',
  standalone: true,
  imports: [],
  templateUrl: './alumnos.component.html',
  styleUrl: './alumnos.component.css'
})
export class AlumnosComponent {
  titulo = 'Listado de Alumnos';
  alumnos: Alumno[];

  constructor(private service: AlumnoService){}

  ngOnInit(){
    this.service.listar().subscribe(alumnos => this.alumnos = alumnos);
  }


}
