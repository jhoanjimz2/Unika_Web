import {
  ApplicationConfig,
  importProvidersFrom,
  provideZoneChangeDetection,
  LOCALE_ID,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes }                                                         from './app.routes';
import { HTTP_INTERCEPTORS }                                              from '@angular/common/http';
import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { HttpInterceptorService }                                         from './core/interceptors/http.interceptor.service';
import { provideToastr }                                                  from 'ngx-toastr';
import { NgxSpinnerModule }                                               from 'ngx-spinner';
import { provideAnimations }                                              from '@angular/platform-browser/animations';
import {provideTranslateService, provideTranslateLoader, TranslateModule} from "@ngx-translate/core";
import {provideTranslateHttpLoader}                                       from "@ngx-translate/http-loader";
import { registerLocaleData }                                             from '@angular/common';
import localeIt                                                           from '@angular/common/locales/it';

registerLocaleData(localeIt);

export const appConfig: ApplicationConfig = {
  providers: [

    { provide: LOCALE_ID, useValue: 'it' },

    provideZoneChangeDetection({ eventCoalescing: true }),

    provideAnimations(),

    provideHttpClient(withInterceptorsFromDi()),
    {
      provide: HTTP_INTERCEPTORS,
      useClass: HttpInterceptorService,
      multi: true,
    },

    // ngx-toastr
    provideToastr({
      positionClass: 'toast-bottom-center',
      timeOut: 4000,
      preventDuplicates: true,
    }),

    importProvidersFrom(
      TranslateModule.forRoot({
        defaultLanguage: 'en',
        loader: provideTranslateHttpLoader({
          prefix: '/assets/i18n/',
          suffix: '.json',
          enforceLoading: true,
          useHttpBackend: true
        }),
      }),
      NgxSpinnerModule
    ),

    importProvidersFrom(
      NgxSpinnerModule.forRoot({
        type: 'ball-scale-multiple',
      })
    ),

    provideRouter(routes),
  ],
};
