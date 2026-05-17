import { Injectable }                  from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { HttpClient, HttpContext }     from '@angular/common/http';
import { API_TOKEN }                   from '../core/interceptors/http.interceptor.service';
import { Project, ResponseProject }    from '../interfaces/projects/project';
import { TypeProyect }                 from '../interfaces/projects/type';
import { environment }                 from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ProjectsService {

  private allProjects$  = new BehaviorSubject<Project[]>([]);
  private typesProject$ = new BehaviorSubject<TypeProyect[]>([]);

  constructor(private http: HttpClient) {}

  getAllProjects(): Observable<Project[]> {
    return this.allProjects$.asObservable();
  }
  getAllTypes(): Observable<TypeProyect[]> {
    return this.typesProject$.asObservable();
  }

  typeProyects() {
    this.http.get<TypeProyect[]>(
      `${environment.apiKrathemis}/project/type-token/findAll?limit=100000&offset=1`,
      { context: new HttpContext().set(API_TOKEN, { krathemis: true }) }
    ).subscribe((response) => {
      this.typesProject$.next(response);
    });
  }

  allProjects() {
    this.http.get<ResponseProject>(
      `${environment.apiKrathemis}/project/findAll/active?limit=100000&offset=1`,
      { context: new HttpContext().set(API_TOKEN, { krathemis: true }) }
    ).subscribe((response) => {
      this.allProjects$.next(response.data);
    });
  }

}
