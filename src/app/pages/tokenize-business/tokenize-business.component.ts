import { CommonModule }                     from '@angular/common';
import { Component }                        from '@angular/core';
import { RouterModule }                     from '@angular/router';
import { HeaderComponent }                  from '../../components/header/header.component';
import { FooterComponent }                  from '../../components/footer/footer.component';
import { GetStartedComponent }              from '../../components/get-started/get-started.component';
import { ReviewsComponent }                 from '../../components/home/reviews/reviews.component';
import { TextBlockComponent }               from '../../components/tokenize/text-block/text-block.component';
import { SuccessfulTokenizationsComponent } from '../../components/tokenize/successful-tokenizations/successful-tokenizations.component';
import { BannerComponent }                  from '../../components/banner/banner.component';
import { Step, stepsTokenizeBusiness, stepsTokenizeIdea } from '../../core/utils';

@Component({
  selector: 'app-tokenize-business',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    HeaderComponent,
    FooterComponent,
    GetStartedComponent,
    ReviewsComponent,
    SuccessfulTokenizationsComponent,
    TextBlockComponent,
    BannerComponent
],
  templateUrl: './tokenize-business.component.html',
  styleUrl: './tokenize-business.component.scss'
})
export class TokenizeBusinessComponent {
  stepsBusiness: Array<Step> = stepsTokenizeBusiness;
  stepsIdea: Array<Step> = stepsTokenizeIdea;
}
