import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PrivacyComponent } from './privacy/privacy.component';
import { AboutComponent } from './about/about.component';
import { BrandComponent } from './brand/brand.component';
import { BlogsComponent } from './blogs/blogs.component';
import { FaqComponent } from './faq/faq.component';
import { NewsComponent } from './news/news.component';
import { EventsComponent } from './events/events.component';
import { InvestorComponent } from './investor/investor.component';
import { CareerComponent } from './career/career.component';
import { MediaComponent } from './media/media.component';

import { StaticPagesRoutingModule } from './static-pages-routing.module';
import { TermsComponent } from './terms/terms.component';
import { StaticPagesComponent } from './static-pages.component';
import { LandingModule } from 'src/app/demo/components/landing/landing.module';

@NgModule({
  declarations: [
    PrivacyComponent, AboutComponent, BrandComponent, BlogsComponent, FaqComponent, NewsComponent, EventsComponent, InvestorComponent, CareerComponent, MediaComponent,  TermsComponent, StaticPagesComponent
  ],
  imports: [
    CommonModule,
    StaticPagesRoutingModule,
    LandingModule
  ]
})
export class StaticPagesModule { }
