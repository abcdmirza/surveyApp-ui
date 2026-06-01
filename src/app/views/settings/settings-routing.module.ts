import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
    {
        path: '',
        redirectTo: 'profile',
        pathMatch: 'full'
    },
    { path: 'profile', loadChildren: () => import('./profile-mangement/profile-mangement.module').then(m => m.ProfileMangementModule) },
    { path: 'agent', loadChildren: () => import('./agent-mangement/agent-mangement.module').then(m => m.AgentMangementModule) },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SettingsRoutingModule { }
