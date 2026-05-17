import { Component } from '@angular/core';
import { HeaderComponent } from '../../components/header/header.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { RouterModule } from '@angular/router';
import { CommonModule, NgFor } from '@angular/common';
import { BannerComponent } from '../../components/banner/banner.component';
import { TextBlockComponent } from '../../components/tokenize/text-block/text-block.component';
import { SuccessfulTokenizationsComponent } from '../../components/tokenize/successful-tokenizations/successful-tokenizations.component';
import { GetStartedComponent } from '../../components/get-started/get-started.component';

interface Value {
  img: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-about-us',
  standalone: true,
  imports: [
    NgFor,
    CommonModule,
    RouterModule,
    HeaderComponent,
    FooterComponent,
    BannerComponent,
    TextBlockComponent,
    SuccessfulTokenizationsComponent,
    GetStartedComponent
  ],
  templateUrl: './about-us.component.html',
  styleUrl: './about-us.component.scss'
})
export class AboutUsComponent {
  numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  ourValues: Value[] = [
    {
      img: "assets/images/icon/marketing-icon.png",
      title: "Area finanziaria",
      description: "Esaminiamo la forza del concept, il modello di ricavi e la scalabilità per identificare idee con reale potenziale finanziario da tokenizzare."
    },
    {
      img: "assets/images/icon/graphic-icon.png",
      title: "Area marketing",
      description: "Definiamo il posizionamento dell’idea, analizzando target, mercato e valore percepito per costruire una strategia di marketing efficace."
    },
    {
      img: "assets/images/icon/legal-icon.png",
      title: "Area tecnica",
      description: "Ci affidiamo a tecnici competenti, integrando risorse interne a consulenti esterni, spesso di provenienza universitaria, per ogni progetto."
    },
    {
      img: "assets/images/icon/fiscal-icon.png",
      title: "Area legale",
      description: "Analizziamo quadro normativo, rischi e tutele necessarie, assicurando che ogni idea rispetti gli standard per diventare un Token Quota."
    },
    {
      img: "assets/images/icon/tech-dev-icon.png",
      title: "Area fiscale",
      description: "Ci assicuriamo che l’idea rispetti le regole fiscali, valutando tassazione, dichiarazioni e trattamenti economici previsti."
    },
    {
      img: "assets/images/icon/social-media-icon.png",
      title: "Area software",
      description: "Abbiamo 2 software house di proprietà all'interno della holding che ci supportano sia per siti web e app che per progetti AI."
    },
  ]
}
