import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule }  from '@angular/forms';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  email: string = '';

  onSubmitNewsletter(event: Event): void {
    event.preventDefault();
    console.log('Newsletter subscription:', this.email);
    // Aquí implementarías la lógica de suscripción
    this.email = '';
  }
}
