import { NgIf }             from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-banner',
  standalone: true,
  imports: [NgIf],
  templateUrl: './banner.component.html',
  styleUrl: './banner.component.scss'
})
export class BannerComponent {
  @Input() title: string = ''
  @Input() capitalizedTitle: string = ''
  @Input() subtitle: string = ''
  @Input() description: string = ''
  @Input() btnText: string = ''
}
