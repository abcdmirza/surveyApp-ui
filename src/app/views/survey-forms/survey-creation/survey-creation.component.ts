import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SurveyService } from 'src/app/services/survey.service';
import { SurveyCreatorModel } from 'survey-creator-core';
import { CryptoSessionStorageService } from 'src/app/services/crypto-session-storage.service';

const creatorOptions = {
    showLogicTab: true,
    isAutoSave: true,
    haveCommercialLicense: true,
};

const defaultJson = {
    pages: [
        {
            name: 'Name',
            elements: [
                {
                    name: 'FirstName',
                    title: 'Enter your first name:',
                    type: 'text',
                },
                {
                    name: 'LastName',
                    title: 'Enter your last name:',
                    type: 'text',
                },
            ],
        },
    ],
};

@Component({
    selector: 'app-survey-creation',
    templateUrl: './survey-creation.component.html',
    styleUrls: ['./survey-creation.component.scss'],
})
export class SurveyCreationComponent implements OnInit {
    surveyCreatorModel: SurveyCreatorModel;
    templateStartDate: Date;
    templateEndDate: Date;

    organisationId: any = null;
    surveyResponse: any;
    orgId: any;
    surveyResById: any;
    surveyId: any;

    constructor(
        private router: Router,
        private route: ActivatedRoute,
        private surveyService: SurveyService,
        private cryptoStorage: CryptoSessionStorageService,
    ) {}

    ngOnInit() {
        this.route.params.subscribe((params: any) => {
            this.surveyId = params['id'];
            console.log(this.surveyId,"surveyId")
            if (this.surveyId) {
                this.surveyService.getSurveyById(this.surveyId).subscribe(
                    (res) => {
                        this.surveyResById = res.survey;
                        console.log(this.surveyResById, 'resp by id');

                        var creatorForId = new SurveyCreatorModel(creatorOptions);
                        creatorForId.text = JSON.stringify(
                            this.surveyResById.schema
                        );
                        creatorForId.saveSurveyFunc = (
                            saveNo: number,
                            callback: Function
                        ) => {
                            window.localStorage.setItem(
                                'survey-json',
                                creatorForId.text
                            );
                            callback(saveNo, true);
                        };

                        this.surveyCreatorModel = creatorForId;
                        console.log(creatorForId,"creatorForId")
                        console.log(this.templateStartDate);
                        if(this.surveyResById?.startDate){
                        this.templateStartDate=new Date(this.surveyResById?.startDate)
                        console.log(this.templateStartDate, 'start date');
                        }
                        if(this.surveyResById?.endDate){
                        this.templateEndDate = new Date(this.surveyResById?.endDate);
                        console.log(this.templateEndDate, 'end date');
                        }
                    },
                    (err) => {
                        console.error(err);
                    }
                );
            }
            else{
                let token_key = sessionStorage.getItem('TOKEN_KEY');
                if (token_key != null) {
                    this.organisationId = JSON.parse(token_key).user.organisation;
                }

                var creator = new SurveyCreatorModel(creatorOptions);
                creator.text =
                    window.localStorage.getItem('survey-json') ||
                    JSON.stringify(defaultJson);

                creator.saveSurveyFunc = (saveNo: number, callback: Function) => {
                    window.localStorage.setItem('survey-json', creator.text);
                    callback(saveNo, true);
                };

                this.surveyCreatorModel = creator;
                console.log(creator,"creator")
            }
        });

    }

    publishSurvey() {
        let reqBody = {
            data: {
                schema: this.surveyCreatorModel.JSON,
                type: 'political',
                subType: 'survey',
                organisation: this.organisationId,
                startDate: new Date(
                    Date.parse(this.templateStartDate.toISOString())
                ),
                endDate: new Date(
                    Date.parse(this.templateEndDate.toISOString())
                ),
            },
        };
        console.log(this.templateStartDate, 'startDate');
        this.surveyService.publishNewSurvey(reqBody).subscribe(
            (res) => {
                window.localStorage.removeItem('survey-json');
                this.router.navigateByUrl('/survey-forms');
            },
            (err) => {}
        );
    }

    updateSurvey(id: any) {
        let token_key = sessionStorage.getItem('TOKEN_KEY');
        if (token_key != null) {
            // console.log(JSON.parse(token_key))
            this.orgId = JSON.parse(token_key).user.organisation;
        }
        var creator = new SurveyCreatorModel(creatorOptions);
        creator.text =
            window.localStorage.getItem('survey-json') ||
            JSON.stringify(defaultJson);

        creator.saveSurveyFunc = (saveNo: number, callback: Function) => {
            window.localStorage.setItem('survey-json', creator.text);
            callback(saveNo, true);
            // saveSurveyJson(
            //     "https://your-web-service.com/",
            //     creator.JSON,
            //     saveNo,
            //     callback
            // );
        };
        this.surveyCreatorModel = creator;
        console.log(this.surveyCreatorModel.JSON, 'updated response');
        let reqBody = {
            data: {
                schema: this.surveyCreatorModel.JSON,
                type: 'political',
                subType: 'survey',
                organisation: this.orgId,
                startDate: this.templateStartDate,
                endDate: this.templateEndDate,
            },
        };
        this.surveyService.updateSurvey(reqBody, this.surveyId).subscribe(
            (res) => {
                window.localStorage.removeItem('survey-json');
                this.router.navigateByUrl('/survey-forms');
            },
            (err) => {}
        );
    }
    resetSurveyFields() {
        this.surveyCreatorModel.text = JSON.stringify(defaultJson);
        window.localStorage.setItem(
            'survey-json',
            this.surveyCreatorModel.text
        );
    }


}

// function saveSurveyJson(url: string | URL, json: object, saveNo: number, callback: Function) {
//   const request = new XMLHttpRequest();
//   request.open('POST', url);
//   request.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
//   request.addEventListener('load', () => {
//       callback(saveNo, true);
//   });
//   request.addEventListener('error', () => {
//       callback(saveNo, false);
//   });
//   request.send(JSON.stringify(json));
// }
