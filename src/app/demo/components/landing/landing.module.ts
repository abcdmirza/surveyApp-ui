import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LandingRoutingModule } from './landing-routing.module';
import { LandingComponent } from './landing.component';
import { StyleClassModule } from 'primeng/styleclass';
import { DividerModule } from 'primeng/divider';
import { ChartModule } from 'primeng/chart';
import { PanelModule } from 'primeng/panel';
import { ButtonModule } from 'primeng/button';
import { LandingTopbarComponent } from './landing-topbar/landing-topbar.component';
import { LandingFooterComponent } from './landing-footer/landing-footer.component';
import { ToastModule } from 'primeng/toast';
import { DialogModule } from 'primeng/dialog';

@NgModule({
    imports: [
        CommonModule,
        LandingRoutingModule,
        DividerModule,
        StyleClassModule,
        ChartModule,
        PanelModule,
        ButtonModule,
        ToastModule,
        DialogModule
    ],
    declarations: [LandingComponent, LandingTopbarComponent, LandingFooterComponent],
    exports: [LandingTopbarComponent, LandingFooterComponent]
})
export class LandingModule { }
