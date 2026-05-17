import {
  HttpClient,
  HttpContext,
  HttpErrorResponse,
} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { environment } from '../../../environments/environment.test';
import { catchError, map, Observable, throwError } from 'rxjs';
import { API_TOKEN } from '../interceptors/http.interceptor.service';
import { TokenType } from '../../interfaces/home.interface';

@Injectable({
  providedIn: 'root',
})
export class TokenService {
  constructor(
    private http: HttpClient,
    private toastr: ToastrService
  ) {}

  getTokenTypes(): Observable<any> {
    let endpoint = `${environment.apiKrathemis}/project/type-token/findAll`;

    return this.http
      .get<TokenType[]>(`${endpoint}`, {
        context: new HttpContext().set(API_TOKEN, { krathemis: true }),
      })
      .pipe(
        map((response) => {
          return response;
        }),
        catchError((error: HttpErrorResponse) => {
          console.error('Error while fetching the token types:', error);

          return throwError(() => error);
        })
      );
  }

  findWithUserBalance(data: any): Observable<any> {
    const { userId, month, year } = data
    let endpoint = `${environment.apiKrathemis}/project/find-all-with-user-balance/${userId}/${month}/${year}`;

    return this.http
      .get<TokenType[]>(`${endpoint}`, {
        context: new HttpContext().set(API_TOKEN, { krathemis: true }),
      })
      .pipe(
        map((response) => {
          return response;
        }),
        catchError((error: HttpErrorResponse) => {
          console.error('Error while fetching the token types:', error);

          return throwError(() => error);
        })
      );
  }
}
