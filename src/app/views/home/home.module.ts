import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HomeRoutingModule } from './home-routing.module';
import { HomepageTenantComponent } from './homepage-tenant/homepage-tenant.component';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { ChartModule } from 'primeng/chart';
import { MenuModule } from 'primeng/menu';
import { PanelMenuModule } from 'primeng/panelmenu';
import { StyleClassModule } from 'primeng/styleclass';
import { TableModule } from 'primeng/table';
import { DashboardsRoutingModule } from 'src/app/demo/components/dashboard/dashboard-routing.module';
import { SharedPackageModule } from 'src/app/shared/shared-packge.module';
import { ManagePlanComponent } from './manage-plan/manage-plan.component';
import { PaymentSuccessComponent } from './payment-success/payment-success.component';
import { PaymentFailedComponent } from './payment-failed/payment-failed.component';


@NgModule({
  declarations: [
    HomepageTenantComponent,
    ManagePlanComponent,
    PaymentSuccessComponent,
    PaymentFailedComponent
  ],
  imports: [
    CommonModule,
    HomeRoutingModule,
    FormsModule,
    ChartModule,
    MenuModule,
    TableModule,
    StyleClassModule,
    PanelMenuModule,
    ButtonModule,
    DashboardsRoutingModule,
    SharedPackageModule
  ]
})
export class HomeModule { }
