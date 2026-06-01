import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AboutComponent } from './about/about.component';
import { BlogsComponent } from './blogs/blogs.component';
import { BrandComponent } from './brand/brand.component';
import { CareerComponent } from './career/career.component';
import { EventsComponent } from './events/events.component';
import { FaqComponent } from './faq/faq.component';
import { InvestorComponent } from './investor/investor.component';
import { MediaComponent } from './media/media.component';
import { NewsComponent } from './news/news.component';
import { PrivacyComponent } from './privacy/privacy.component';
import { TermsComponent } from './terms/terms.component';
import { StaticPagesComponent } from './static-pages.component';

const routes: Routes = [
    {
        path: '', component: StaticPagesComponent, children: [
            // static pages for company
            { path: 'aboutus', component: AboutComponent, pathMatch: 'full' },
            { path: 'news', component: NewsComponent, pathMatch: 'full' },
            { path: 'IR', component: InvestorComponent, pathMatch: 'full' },
            { path: 'career', component: CareerComponent, pathMatch: 'full' },
            { path: 'media', component: MediaComponent, pathMatch: 'full' },
            // static pages for Community
            { path: 'events', component: EventsComponent, pathMatch: 'full' },
            // { path: 'faq', component: FaqComponent, pathMatch: 'full' },
            { path: 'blogs', component: BlogsComponent, pathMatch: 'full' },
            // static pages for Legal
            { path: 'brand', component: BrandComponent, pathMatch: 'full' },
            { path: 'privacy', component: PrivacyComponent, pathMatch: 'full' },
            { path: 'terms', component: TermsComponent, pathMatch: 'full' },
        ]
    },
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class StaticPagesRoutingModule { }
