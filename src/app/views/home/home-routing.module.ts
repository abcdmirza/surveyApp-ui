import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomepageTenantComponent } from './homepage-tenant/homepage-tenant.component';
import { ManagePlanComponent } from './manage-plan/manage-plan.component';
import { PaymentSuccessComponent } from './payment-success/payment-success.component';
import { PaymentFailedComponent } from './payment-failed/payment-failed.component';

const routes: Routes = [
    { path: '', component: HomepageTenantComponent, pathMatch: 'full' },
    { path: 'plan', component: ManagePlanComponent, pathMatch: 'full' },
    { path: 'success', component: PaymentSuccessComponent, pathMatch: 'full' },
    { path: 'failed', component: PaymentFailedComponent, pathMatch: 'full' },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HomeRoutingModule { }
