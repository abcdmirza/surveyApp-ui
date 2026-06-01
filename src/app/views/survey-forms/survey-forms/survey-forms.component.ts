import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MessageService } from 'primeng/api';
import { SurveyService } from 'src/app/services/survey.service';
import { Model } from 'survey-core';

@Component({
    selector: 'app-survey-forms',
    templateUrl: './survey-forms.component.html',
    styleUrls: ['./survey-forms.component.scss']
})
export class SurveyFormsComponent implements OnInit {
    constructor(private route: ActivatedRoute, private surveyService: SurveyService, private messageService: MessageService) {

    }
    model: Model;
    ngOnInit() {
        this.route.params.subscribe((params: any) => {
            var surveyId = params['id'];
            if (surveyId) {
                this.surveyService.getSurveyById(surveyId).subscribe((res) => {
                    const survey = new Model(res.survey.schema);
                    survey.onComplete.add((sender, options) => {
                        let reqBody = {
                            data: {
                                response: sender.data,
                            }
                        };
                        this.surveyService.submitSurveyResponse(surveyId, reqBody).subscribe((res) => {
                            this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Survey Response Submitted Successfully!!', life: 5000 });
                        }, (err) => {
                            this.messageService.add({ severity: 'error', summary: 'Error', detail: err.error.message, life: 5000 });
                        })
                    });
                    this.model = survey;
                }, (err) => {

                })
            }
        })
    }
}
