import { CommonModule }                     from '@angular/common';
import { Component }                        from '@angular/core';
import { RouterModule }                     from '@angular/router';
import { HeaderComponent }                  from '../../components/header/header.component';
import { FooterComponent }                  from '../../components/footer/footer.component';
import { GetStartedComponent }              from "../../components/get-started/get-started.component";
import { TokenizeBannerMainComponent }      from '../../components/tokenize/tokenize-banner-main/tokenoze-banner-main.component';
import { SuccessfulTokenizationsComponent } from '../../components/tokenize/successful-tokenizations/successful-tokenizations.component';
import { ReviewsComponent }                 from "../../components/home/reviews/reviews.component";
import { TextBlockComponent }               from '../../components/tokenize/text-block/text-block.component';
import { Step, stepsTokenize } from '../../core/utils';

@Component({
  selector: 'app-tokenize',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    HeaderComponent,
    FooterComponent,
    GetStartedComponent,
    TokenizeBannerMainComponent,
    SuccessfulTokenizationsComponent,
    ReviewsComponent,
    TextBlockComponent
],
  templateUrl: './tokenize.component.html',
  styleUrl: './tokenize.component.scss'
})
export class TokenizeComponent {
  steps: Array<Step> = stepsTokenize;
}
