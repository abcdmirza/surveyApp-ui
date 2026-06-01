import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OrganiztionRoutingModule } from './organiztion-routing.module';
import { OrganizationListComponent } from './organization-list/organization-list.component';
import { CreateOrganizationComponent } from './create-organization/create-organization.component';
import { EditOrganizationComponent } from './edit-organization/edit-organization.component';
import { SurveyModule } from 'survey-angular-ui';
import { SurveyCreatorModule } from 'survey-creator-angular';
import { SharedPackageModule } from 'src/app/shared/shared-packge.module';
import { GMapModule } from 'primeng/gmap';

@NgModule({
    declarations: [
        OrganizationListComponent,
        CreateOrganizationComponent,
        EditOrganizationComponent,
    ],
    imports: [
        CommonModule,
        OrganiztionRoutingModule,
        SurveyModule,
        SurveyCreatorModule,
        SharedPackageModule,
        GMapModule,
    ],
})
export class OrganiztionModule {}
