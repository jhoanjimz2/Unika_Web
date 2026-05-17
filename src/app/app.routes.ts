import { Routes }                    from '@angular/router';
import { HomeComponent }             from './pages/home/home.component';
import { TokenizeComponent }         from './pages/tokenize/tokenize.component';
import { TokenizeIdeaComponent }     from './pages/tokenize-idea/tokenize-idea.component';
import { TokenizeBusinessComponent } from './pages/tokenize-business/tokenize-business.component';
import { authGuard }                 from './core/guards/auth.guard';
import { ContactUsComponent } from './pages/contact-us/contact-us.component';
import { AboutUsComponent } from './pages/about-us/about-us.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/homepage',
    pathMatch: 'full',
  },
  {
    path: 'homepage',
    component: HomeComponent,
  },
  {
    path: 'perche-investire',
    component: TokenizeComponent,
  },
  {
    path: 'tokenize',
    component: TokenizeBusinessComponent,
  },
  {
    path: 'tokenize-idea',
    component: TokenizeIdeaComponent,
  },
  {
    path: 'login',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/login/login.component').then(m => m.LoginComponent),
    // component: LoginComponent,
  },
  {
    path: 'recover-pin',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/recover-pin/recover-pin.component').then(m => m.RecoverPinComponent),
    // component: LoginComponent,
  },
  {
    path: 'wallet',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/wallet/wallet.component').then(m => m.WalletComponent),
  },
  {
    path: 'contact-us',
    component: ContactUsComponent,
  },
  {
    path: 'chi-siamo',
    component: AboutUsComponent,
  },
  // Más rutas...
];
