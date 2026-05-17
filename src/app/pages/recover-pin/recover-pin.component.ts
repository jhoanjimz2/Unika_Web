import { Component } from '@angular/core';
import { flags }     from '../../core/utils';
import { FormsModule, NgForm } from '@angular/forms';
import { RecoverPinData } from '../../interfaces/general/authentication.interface';
import { TokenService } from '../../core/service/token.service';
import { AuthenticationService } from '../../core/service/authentication.service';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-recover-pin',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './recover-pin.component.html',
  styleUrl: './recover-pin.component.scss'
})
export class RecoverPinComponent {
  constructor(
    private authenticationService: AuthenticationService,
    private translate: TranslateService
  ) {}

  recoverPinData: RecoverPinData = {
    countryCode: '+55 BR',
    phone: '',
  };

  flags: Record<string, string> = flags;
  
  // router = inject(Router);

  get currentFlag(): string {
    return this.flags[this.recoverPinData.countryCode] || 'assets/images/flags/default.jpg';
  }

  recoverPin(recoverPinForm: NgForm) {
    const prefix = recoverPinForm.value.countryCode.split(" ")[0]
    const phone = recoverPinForm.value.phone.toString()
    console.log(prefix, phone)

    const data = {
      from: "Passaparola",
      to: prefix + phone,
      text: "Your code is ",
      languageCode: localStorage.getItem("appUnika_language")
        ? localStorage.getItem("appUnika_language")
        : "es"
    }

    // the ssending sms still doens't work,
    // but i couldn't implement this because you gotta be logged in to
    // call this send sms endpoint, which is weird
    this.authenticationService.verifyPhoneNumber({ prefix, phone }).subscribe({
      next: (res) => {
        this.authenticationService.sendSmsCode(data).subscribe({
          next: (res) => {
            console.log(res);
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
