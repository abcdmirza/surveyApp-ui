import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SurveyFormsRoutingModule } from './survey-forms-routing.module';
import { MySurveysComponent } from './my-surveys/my-surveys.component';
import { SurveyCreationComponent } from './survey-creation/survey-creation.component';
import { SurveyFormsComponent } from './survey-forms/survey-forms.component';
import { SurveyReportsComponent } from './survey-reports/survey-reports.component';
import { SurveyModule } from 'survey-angular-ui';
import { SurveyCreatorModule } from 'survey-creator-angular';
import { SharedPackageModule } from 'src/app/shared/shared-packge.module';
import { SurveyMetricsComponent } from './survey-metrics/survey-metrics.component';
import { GMapModule } from 'primeng/gmap';
import { AddOrRemoveAgentsComponent } from './add-or-remove-agents/add-or-remove-agents.component';


@NgModule({
  declarations: [
    MySurveysComponent,
    SurveyCreationComponent,
    SurveyFormsComponent,
    SurveyReportsComponent,
    SurveyMetricsComponent,
    AddOrRemoveAgentsComponent
  ],
  imports: [
    CommonModule,
    SurveyFormsRoutingModule,
    SurveyModule,
    SurveyCreatorModule,
    SharedPackageModule,
    GMapModule,


  ]
})
export class SurveyFormsModule { }
