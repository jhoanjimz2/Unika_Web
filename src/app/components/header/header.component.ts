import { Component, OnInit, AfterViewInit } from '@angular/core';
import { RouterModule }                     from '@angular/router';
import { CommonModule }                     from '@angular/common';
import { TranslatePipe, TranslateDirective, TranslateService }  from "@ngx-translate/core";
import { AuthenticationService } from '../../core/service/authentication.service';

declare var $: any;

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule, TranslatePipe, TranslateDirective],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit, AfterViewInit {
  constructor(
    private translate: TranslateService,
    private authenticationService: AuthenticationService
  ) { }

  languages: Record<string, string> = {
    'es': 'ES/EUR',
    'en' : 'EN/EUR',
    'it' : 'IT/EUR'
  };

  get currentLanguage(): string {
    return this.languages[this.translate.getCurrentLang()] || 'es';
  }

  ngOnInit(): void {
  }

  ngAfterViewInit(): void {
    this.initializeMobileMenu();
  }

  switchTheme(event: Event): void {
    event.preventDefault();
    if (typeof $ !== 'undefined' && (window as any).switchTheme) {
      (window as any).switchTheme();
    }
  }

  changeLanguage(lang: string): void {
    this.translate.use(lang);
    localStorage.setItem('appUnika_language', lang);
  }

  private initializeMobileMenu(): void {
    if (typeof $ !== 'undefined') {
      $('.mobile-button').on('click', (event: Event) => {
        const button = event.currentTarget as HTMLElement;
        $(button).toggleClass('active');
        $('.main-nav').toggleClass('active');
      });
    }
  }

  logout(): void {
    this.authenticationService.logout();
  }
}
