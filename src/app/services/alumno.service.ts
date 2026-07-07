import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams} from '@angular/common/http';
import { Alumno } from '../models/alumno';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AlumnoService {

  private cabeceras: HttpHeaders = new HttpHeaders({'Content-Type': 'application/json'});
  private baseEndpoint = 'http://localhost:8089/api/alumnos';
  constructor(private http: HttpClient) { }

  public listar(): Observable<Alumno[]> {
   return this.http.get<Alumno[]>(this.baseEndpoint);
  }

  public ver(id: number): Observable<Alumno> {
    return this.http.get<Alumno>(this.baseEndpoint + '/' + id);
  }

  public crear(alumno: Alumno): Observable<Alumno> {
    return this.http.post<Alumno>(this.baseEndpoint, alumno, {headers: this.cabeceras});
  }

  public editar(alumno: Alumno): Observable<Alumno> {
    return this.http.put<Alumno>(this.baseEndpoint + '/' 
      + alumno.id, alumno, {headers: this.cabeceras});
  }

  public eliminar(id: number): Observable<void> {
    return this.http.delete<void>(this.baseEndpoint + '/' + id);
  }

  public listarPageable(page: string, size: string): Observable<any> {
    const params = new HttpParams()
                      .set('page', page)
                      .set('size', size);
    return this.http.get<any>(`${this.baseEndpoint}/pagina`, {params: params});
  }
}
