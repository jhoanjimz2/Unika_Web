import { NgFor, NgIf } from '@angular/common';
import { Component, Input } from '@angular/core';
import { HeaderImage, Step, stepsHeaderImages, stepsHome } from '../../core/utils';

@Component({
  selector: 'app-get-started',
  standalone: true,
  imports: [NgIf, NgFor],
  templateUrl: './get-started.component.html',
  styleUrl: './get-started.component.scss'
})
export class GetStartedComponent {
  @Input() title: string = '';
  @Input() description: string = '';
  @Input() displayButtons: boolean = false;
  @Input() btnText: string = '';
  @Input() showImages: boolean = false;
  @Input() secondBuuton: boolean = false;
  @Input() hideSteps: boolean = false;

  @Input() steps: Array<Step> = [];
  @Input() headerImages: HeaderImage[] = stepsHeaderImages;
}
