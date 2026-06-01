import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { NotfoundComponent } from './demo/components/notfound/notfound.component';
import { AppLayoutComponent } from "./layout/app.layout.component";

@NgModule({
    imports: [
        RouterModule.forRoot([
            { path: '', redirectTo: 'landing', pathMatch: 'full' },
            {
                path: '', component: AppLayoutComponent,
                children: [
                    { path: 'dashboard', loadChildren: () => import('./demo/components/dashboard/dashboard.module').then(m => m.DashboardModule) },
                    { path: 'home', loadChildren: () => import('./views/home/home.module').then((m) => m.HomeModule) },
                    { path: 'survey-forms', loadChildren: () => import('./views/survey-forms/survey-forms.module').then((m) => m.SurveyFormsModule) },
                    { path: 'organization', loadChildren: () => import('./views/organiztion/organiztion.module').then((m) => m.OrganiztionModule) },
                    { path: 'scheme-logic', loadChildren: () => import('./views/scheme-logic/scheme-logic.module').then((m) => m.SchemeLogicModule) },
                    { path: 'social-scraping', loadChildren: () => import('./views/social-scraping/social-scraping.module').then((m) => m.SocialScrapingModule) },
                    { path: 'reputation-management', loadChildren: () => import('./views/reputation-management/reputation-management.module').then((m) => m.ReputationManagementModule) },
                    { path: 'agents', loadChildren: () => import('./views/settings/agent-mangement/agent-mangement.module').then((m) => m.AgentMangementModule) },
                    { path: 'profile', loadChildren: () => import('./views/settings/profile-mangement/profile-mangement.module').then((m) => m.ProfileMangementModule) },
                    { path: 'clusters', loadChildren: () => import('./views/cluster-management/cluster-management.module').then((m) => m.ClusterManagementModule) },
                ]
            },
            { path: 'auth', loadChildren: () => import('./views/auth/auth.module').then(m => m.AuthModule) },
            { path: 'verify-email', redirectTo: 'landing' },
            { path: 'landing', loadChildren: () => import('./demo/components/landing/landing.module').then(m => m.LandingModule) },
            { path: 's', loadChildren: () => import('./views/static-pages/static-pages.module').then((m) => m.StaticPagesModule) },
            { path: 'notfound', component: NotfoundComponent },
            { path: '**', redirectTo: '/notfound' },
        ], { scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled', onSameUrlNavigation: 'reload' })
    ],
    exports: [RouterModule]
})
export class AppRoutingModule {
}
