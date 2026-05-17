import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-successful-tokenizations',
  standalone: true,
  imports: [],
  templateUrl: './successful-tokenizations.component.html',
  styleUrl: './successful-tokenizations.component.scss'
})
export class SuccessfulTokenizationsComponent {
  @Input() title: string = '';
  @Input() description: string = '';
  @Input() bgColor: boolean = false;

  partners = Array(9);
}
