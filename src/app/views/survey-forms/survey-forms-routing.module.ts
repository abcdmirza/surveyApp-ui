import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MySurveysComponent } from './my-surveys/my-surveys.component';
import { SurveyCreationComponent } from './survey-creation/survey-creation.component';
import { SurveyFormsComponent } from './survey-forms/survey-forms.component';
import { SurveyReportsComponent } from './survey-reports/survey-reports.component';
import { SurveyMetricsComponent } from './survey-metrics/survey-metrics.component';
import { AddOrRemoveAgentsComponent } from './add-or-remove-agents/add-or-remove-agents.component';

const routes: Routes = [
    {
        path: '',
        redirectTo: 'my-list',
        pathMatch: 'full'
    },
    {
        path: 'create',
        component: SurveyCreationComponent,
    },
    {
        path: 'create/:id',
        component: SurveyCreationComponent,
    },
    {
        path: 'my-list',
        component: MySurveysComponent,
    },
    {
        path: 'reports',
        component: SurveyReportsComponent,
    },
    {
        path: 'slug/:id',
        component: SurveyFormsComponent,
    },
    {
        path: 'metrics/:id',
        component: SurveyMetricsComponent,
    },
    {
        path:'addOrRemoveAgents/:id',
        component:AddOrRemoveAgentsComponent
    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class SurveyFormsRoutingModule { }
