import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CreateOrganizationComponent } from './create-organization/create-organization.component';
import { OrganizationListComponent } from './organization-list/organization-list.component';
import { EditOrganizationComponent } from './edit-organization/edit-organization.component';

const routes: Routes = [
    {
        path: '',
        redirectTo: 'list',
        pathMatch: 'full'
    },
    {
        path: 'create',
        component: CreateOrganizationComponent,
    },
    {
        path: 'create/:id',
        component: CreateOrganizationComponent,
    },
    {
        path: 'list',
        component: OrganizationListComponent,
    },
    {
        path: 'edit',
        component:EditOrganizationComponent,
    }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OrganiztionRoutingModule { }
