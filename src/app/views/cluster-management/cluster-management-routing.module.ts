import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MyClustersComponent } from './my-clusters/my-clusters.component';

const routes: Routes = [
    { path: '', pathMatch: 'full', component: MyClustersComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ClusterManagementRoutingModule { }
