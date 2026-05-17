import { Component }              from '@angular/core';
import { RouterOutlet }           from '@angular/router';
import { NgIf }                   from '@angular/common';

import { NgxSpinnerModule }       from 'ngx-spinner';
import { TranslateService }       from '@ngx-translate/core';

import { environment }            from '../environments/environment.test';
import { PhoneScreenComponent }   from './components/phone-screen/phone-screen.component';
import { DeviceDetectionService } from './core/service/device-detection.service';
import { AuthenticationService }  from './core/service/authentication.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NgxSpinnerModule, PhoneScreenComponent, NgIf],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'unika-web';
  isMobile = false;

  constructor(
    private translate: TranslateService,
    private deviceService: DeviceDetectionService,
    private authenticationService: AuthenticationService
  ) {
    this.translate.addLangs(environment.language.list);
    this.translate.setFallbackLang('en');

    const savedLang = localStorage.getItem('appUnika_language') || 'es';
    this.translate.use(savedLang);
  }

  ngOnInit() {
    this.isMobile = this.deviceService.isMobile();
    if (this.isMobile) {
      this.redirectToUnikaApp();
    } else {
      this.authenticationService.publicToken().subscribe()
    }
  }

  redirectToUnikaApp() {
    window.location.href = 'https://unika.app';
  }
}
