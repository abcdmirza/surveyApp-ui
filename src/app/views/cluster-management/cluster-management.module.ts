import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClusterManagementRoutingModule } from './cluster-management-routing.module';
import { MyClustersComponent } from './my-clusters/my-clusters.component';
import { OrganizationChartModule } from 'primeng/organizationchart';
import { ButtonModule } from 'primeng/button';

@NgModule({
  declarations: [
    MyClustersComponent,
  ],
  imports: [
    CommonModule,
    ClusterManagementRoutingModule,
    OrganizationChartModule,
    ButtonModule
  ]
})
export class ClusterManagementModule { }
