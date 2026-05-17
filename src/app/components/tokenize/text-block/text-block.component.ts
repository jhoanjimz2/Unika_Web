import { CommonModule, NgClass } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-text-block',
  standalone: true,
  imports: [NgClass, CommonModule],
  templateUrl: './text-block.component.html',
  styleUrl: './text-block.component.scss'
})
export class TextBlockComponent {
  @Input() title: string = ''
  @Input() subtitle1: string = ''
  @Input() subtitle2: string = ''
  @Input() subtitle3: string = ''
  @Input() description: string = ''
  @Input() desc1: string = ''
  @Input() desc2: string = ''
  @Input() desc3: string = ''
  @Input() reversed: boolean = false
  @Input() bgColor: boolean = false
  @Input() btnText: string = 'Discover more'
}
