import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListAgentsComponent } from './list-agents/list-agents.component';

const routes: Routes = [
    {
        path: '',
        redirectTo: 'list',
        pathMatch: 'full'
    },
    { path: 'list', component: ListAgentsComponent, pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AgentMangementRoutingModule { }
