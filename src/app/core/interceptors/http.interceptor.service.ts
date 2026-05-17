import { Injectable }             from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpErrorResponse,
  HttpContextToken,
} from '@angular/common/http';

import { Observable, throwError } from 'rxjs';
import { catchError, finalize }   from 'rxjs/operators';
import { NgxSpinnerService }      from 'ngx-spinner';
import { ToastrService }          from 'ngx-toastr';
import { TranslateService }       from '@ngx-translate/core';

import { ApiToken }               from '../../interfaces/general/api-token.interface';
import { AuthenticationService }  from '../service/authentication.service';

const apiToken: ApiToken = {
  krathemis: false,
  krathemisBasic: false,
  applicationJson: false,
};

export const API_TOKEN = new HttpContextToken<ApiToken>(() => apiToken);

@Injectable({
  providedIn: 'root',
})
export class HttpInterceptorService implements HttpInterceptor {
  private activeRequests = 0;

  constructor(
    private authenticationService: AuthenticationService,
    private spinner: NgxSpinnerService,
    private toastr: ToastrService,
    private translate: TranslateService
  ) {}

  intercept(
    req: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    this.activeRequests++;
    this.spinner.show();

    // Obtener userToken (prioritario)
    const userToken: string | null = localStorage.getItem('appUnika_userToken')
      ? localStorage.getItem('appUnika_userToken')
      : sessionStorage.getItem('appUnika_userToken');

    // Obtener basicToken (fallback)
    const basicToken: string | null = localStorage.getItem('appUnika_basicToken');

    let reqClone = req;
    let authorization: string = '';

    const apiContext = req.context.get(API_TOKEN);

    // Si requiere krathemis o apiGateway, usar userToken o basicToken como fallback
    if (apiContext.krathemis || apiContext.apiGateway) {
      if (userToken) {
        authorization = 'Bearer ' + userToken;
      } else if (basicToken) {
        authorization = 'Bearer ' + basicToken;
      }
    }

    // Si requiere krathemisBasic, usar basicToken
    if (apiContext.krathemisBasic && basicToken) {
      authorization = 'Bearer ' + basicToken;
    }

    // Aplicar Authorization header si existe
    if ((apiContext.krathemis || apiContext.krathemisBasic || apiContext.apiGateway) && authorization) {
      reqClone = req.clone({
        headers: req.headers.set('Authorization', authorization),
      });
    }

    // Aplicar X-Uid header para apiGateway
    if (apiContext.apiGateway) {
      const user = localStorage.getItem('appUnika_user');
      if (user) {
        reqClone = reqClone.clone({
          headers: reqClone.headers.set('X-Uid', JSON.parse(user).id),
        });
      }
    }

    return next.handle(reqClone).pipe(
      catchError((error) => this.handleError(error)),
      finalize(() => {
        this.activeRequests--;
        if (this.activeRequests === 0) {
          this.spinner.hide();
        }
      })
    );
  }

  /**
   * Manejo de errores HTTP
   */
  private handleError(error: HttpErrorResponse): Observable<never> {
    let message: string = '';
    let i = 0;

    if (error.error) {
      if (typeof error.error.message === 'object') {
        error.error.message.forEach((ms: string) => {
          message +=
            i === error.error.message.length - 1 ? `${ms}.` : `${ms}, `;
          i++;
        });
      }
      if (error.error.message) message = error.error.message;
    }

    if (error.status === 401) {
      // this.toastr.error(this.translate.instant('GENERAL.SESSION_EXPIRED'));
      // this.authenticationService.logout();
    } else if (error.status >= 400 && error.status <= 499) {
      this.toastr.error(message, 'Error');
    } else {
      this.toastr.error(
        message ? message : this.translate.instant('GENERAL.SERVER_ERROR')
      );
    }

    return throwError(() => error);
  }
}
