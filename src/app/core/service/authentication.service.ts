import {
  HttpClient,
  HttpContext,
  HttpErrorResponse,
} from '@angular/common/http';
import {
  CheckSmsCodeReqeust,
  CheckSmsResponse,
  LoginData,
  LoginResponse,
  SmsSendCodeRequest,
  SmsSendCodeResponse,
  VerifyPhoneNumberRequest
} from '../../interfaces/general/authentication.interface';
import { Injectable }                              from '@angular/core';
import { catchError, map, Observable, throwError } from 'rxjs';
import { environment }                             from '../../../environments/environment.test';
import { API_TOKEN }                               from '../interceptors/http.interceptor.service';
import { ToastrService }                           from 'ngx-toastr';
import { User }                                    from '../../interfaces/general/user.interface';

@Injectable({
  providedIn: 'root',
})
export class AuthenticationService {
  constructor(
    private http: HttpClient,
    private toastr: ToastrService
  ) {}

  login(data: LoginData, rememberMe: boolean): Observable<any> {
    return this.http
      .post<User>(`${environment.apiKrathemis}/auth/login`, data, {
        context: new HttpContext().set(API_TOKEN, { krathemis: true }),
      })
      .pipe(
        map((response) => {
          console.log('Login response:', response);

          if (response?.token) {
            if (rememberMe) {
              localStorage.setItem('appUnika_userToken', response.token);
            } else {
              sessionStorage.setItem('appUnika_userToken', response.token)
            }
          }
          return response;
        }),
        catchError((error: HttpErrorResponse) => {
          console.error('Login failed:', error);
          return throwError(() => error);
        })
      );
  }

  // register(data: any): Observable<any> {
  //   return this.http
  //     .post<any>(`${environment.apiKrathemis}/auth/register`, data, {
  //       context: new HttpContext().set(API_TOKEN, { krathemis: true }),
  //     })
  //     .pipe(
  //       map((response) => {
  //         console.log('Registration response:', response);
  //         return response;
  //       }),
  //       catchError((error: HttpErrorResponse) => {
  //         console.error('Registration failed:', error);
  //         return throwError(() => error);
  //       })
  //     );
  // }

  verifyPhoneNumber(data: VerifyPhoneNumberRequest): Observable<any> {
    const { prefix, phone } = data;

    let endpoint = `${environment.apiKrathemis}/auth/check-phone/${prefix}/${phone}`;

    return this.http
      .get<LoginResponse>(endpoint, {
        context: new HttpContext().set(API_TOKEN, { krathemis: true }),
      })
      .pipe(
        map((response) => {
          console.log('Phonue number verified');
          return response;
        }),
        catchError((error: HttpErrorResponse) => {
          console.error('Verifying phone number failed:', error);

          return throwError(() => error);
        })
      );
  }

  sendSmsCode(data: SmsSendCodeRequest): Observable<any> {
    return this.http
      .post<SmsSendCodeResponse>(`${environment.apiKrathemis}/sms-code`, {
        ...data,
        hash: "TOjcZL9all+"
      }, {
        context: new HttpContext().set(API_TOKEN, { krathemis: true }),
      })
      .pipe(
        map((response) => {
          console.log('SMS code sent');
          return response;
        }),
        catchError((error: HttpErrorResponse) => {
          console.error('Send SMS code failed:', error);
          return throwError(() => error);
        })
      );
  }

  checkSmsCode(data: CheckSmsCodeReqeust): Observable<any> {
    const { code, idResponse } = data;
    return this.http
      .get<CheckSmsResponse>(`${environment.apiKrathemis}/sms-code/check/${code}/${idResponse}`, {
        context: new HttpContext().set(API_TOKEN, { krathemis: true }),
      })
      .pipe(
        map((response) => {
          console.log('Checking SMS code response:', response);
          return response;
        }),
        catchError((error: HttpErrorResponse) => {
          console.error('Checking SMS code failed:', error);
          return throwError(() => error);
        })
      );
  }

  // logout(): Observable<any> {
  //   return this.http
  //     .post<any>(`${environment.apiKrathemis}/auth/logout`, {}, {
  //       context: new HttpContext().set(API_TOKEN, { krathemis: true }),
  //     })
  //     .pipe(
  //       map((response) => {
  //         console.log('Logout response:', response);
  //         return response;
  //       }),
  //       catchError((error: HttpErrorResponse) => {
  //         console.error('Logout failed:', error);
  //         return throwError(() => error);
  //       })
  //     );
  // }


  publicToken(): Observable<any> {
    return this.http
      .post<any>(`${environment.apiKrathemis}/auth/public-authentication`, {}, {})
      .pipe(
        map((response) => {
          localStorage.setItem('appUnika_basicToken', response.token)
          return response;
        })
      );
  }

  logout(): void {
    localStorage.removeItem('appUnika_userToken')
    sessionStorage.removeItem('appUnika_userToken')
  }
}
