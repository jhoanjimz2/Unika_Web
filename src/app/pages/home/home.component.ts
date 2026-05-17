import { AfterViewInit, Component, OnInit }             from '@angular/core';
import { CommonModule }                  from '@angular/common';
import { RouterModule }                  from '@angular/router';
import { HeaderComponent }               from '../../components/header/header.component';
import { FooterComponent }               from '../../components/footer/footer.component';
import { HomeBannerComponent }           from '../../components/home/home-banner/home-banner.component';
import { MarketUpdateComponent }         from '../../components/market-update/market-update.component';
import { GetStartedComponent }           from '../../components/get-started/get-started.component';
import { DownloadWebappComponent }       from '../../components/home/download-webapp/download-webapp.component';
import { ReviewsComponent }              from "../../components/home/reviews/reviews.component";
import { TokenizeBusinessHomeComponent } from "../../components/home/tokenize-business-home/tokenize-business-home.component";
import { Step, stepsHome } from '../../core/utils';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    HeaderComponent,
    FooterComponent,
    HomeBannerComponent,
    MarketUpdateComponent,
    GetStartedComponent,
    DownloadWebappComponent,
    ReviewsComponent,
    TokenizeBusinessHomeComponent
],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit, AfterViewInit {
  steps: Array<Step> = stepsHome;

  ngOnInit(): void {
  }
  ngAfterViewInit() {
    setTimeout(() => {
      this.initTemplateScripts();
    }, 50);
  }

  initTemplateScripts() {
    this.initTabs();

    // Re-init AOS
    if (AOS) {
      AOS.refreshHard();
    }
  }

  initTabs() {
    $(".flat-tabs").each(function (this: HTMLElement) {
      $(this).find(".content-tab").children().hide();
      $(this).find(".content-tab").children().first().show();

      $(this)
        .find(".menu-tab li")
        .off("click")              // prevent duplication!
        .on("click", function (this: HTMLElement) {
          const liActive = $(this).index();
          const parent = $(this).closest(".flat-tabs");
          const contentTab = parent.find(".content-tab").children();

          contentTab.hide().removeClass("active");
          contentTab.eq(liActive).fadeIn("slow").addClass("active");

          $(this).addClass("active").siblings().removeClass("active");
        });
    });
  }
}
