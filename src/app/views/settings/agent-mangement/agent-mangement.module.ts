import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AgentMangementRoutingModule } from './agent-mangement-routing.module';
import { ListAgentsComponent } from './list-agents/list-agents.component';
import { SharedPackageModule } from 'src/app/shared/shared-packge.module';


@NgModule({
  declarations: [
    ListAgentsComponent
  ],
  imports: [
    CommonModule,
    AgentMangementRoutingModule,
    SharedPackageModule
  ]
})
export class AgentMangementModule { }
