import { Component, inject }     from '@angular/core';
import { LoginData }             from '../../interfaces/general/authentication.interface';
import { FormsModule, NgForm }   from '@angular/forms';
import { AuthenticationService } from '../../core/service/authentication.service';
import { Router }                from '@angular/router';
import { flags }                 from '../../core/utils';
import { ToastrService }         from 'ngx-toastr';
import { TranslateService }      from '@ngx-translate/core';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  loginData: LoginData = {
    countryCode: '+55 BR',
    phone: '',
    pin: '',
    rememberMe: false
  };

  flags: Record<string, string> = flags;

  router = inject(Router);

  get currentFlag(): string {
    return this.flags[this.loginData.countryCode] || 'assets/images/flags/default.jpg';
  }

  constructor(
    private authenticationService: AuthenticationService,
    private toastr: ToastrService,
    private translate: TranslateService
  ) {}

  login(loginForm: NgForm) {
    const [prefix, countryCode] = loginForm.value.countryCode.split(' ');
    const phone = loginForm.value.phone.toString();

    const data = {
      countryCode,
      phone,
      pin: loginForm.value.pin,
      rol: 'user', // for now
    }

    console.log(data)
    this.authenticationService.verifyPhoneNumber({ prefix, phone }).subscribe({
      next: () => {
        this.authenticationService.login(data, loginForm.value.rememberMe).subscribe({
          next: () => {
            console.log('User logged in!');
            this.toastr.success(this.translate.instant('SUCCESS.LOGIN'));
            this.router.navigate(['/homepage']);
          },
          error: () => {
            console.log('Invalid credentials');
          },
        });
      },
      error: () => {
        console.log('Phone number not registered');
      },
    })
  }
}
