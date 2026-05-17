import { CommonModule }                     from '@angular/common';
import { Component }                        from '@angular/core';
import { RouterModule }                     from '@angular/router';
import { HeaderComponent }                  from '../../components/header/header.component';
import { FooterComponent }                  from '../../components/footer/footer.component';
import { GetStartedComponent }              from '../../components/get-started/get-started.component';
import { ReviewsComponent }                 from '../../components/home/reviews/reviews.component';
import { SuccessfulTokenizationsComponent } from '../../components/tokenize/successful-tokenizations/successful-tokenizations.component';
import { TextBlockComponent }               from '../../components/tokenize/text-block/text-block.component';
import { BannerComponent } from '../../components/banner/banner.component';

@Component({
  selector: 'app-tokenize-idea',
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
  templateUrl: './tokenize-idea.component.html',
  styleUrl: './tokenize-idea.component.scss'
})
export class TokenizeIdeaComponent {

}
