import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MessageService } from 'primeng/api';
import { SurveyService } from 'src/app/services/survey.service';
import { Model } from 'survey-core';
import { DocumentHelper, VisualizationPanel } from "survey-analytics";
// import html2canvas from 'html2canvas';
// import { jsPDF } from 'jspdf';


@Component({
    selector: 'app-survey-metrics',
    templateUrl: './survey-metrics.component.html',
    styleUrls: ['./survey-metrics.component.scss']
})
export class SurveyMetricsComponent implements OnInit {
    items: ({ label: string; items: { label: string; icon: string; command: () => void; }[]; } | { label: string; items: ({ label: string; icon: string; url: string; routerLink?: undefined; } | { label: string; icon: string; routerLink: string; url?: undefined; })[]; })[];
    tabsInfo: any[] = [];
    surveyByIdResponse: any;
    dataFromServer: any[] = [];

    constructor(private route: ActivatedRoute, private surveyService: SurveyService, private messageService: MessageService) {
    }

    model: Model;
    data: any;
    options: any;
    questions: any[]=[];

    selectedQuestion: any;
    mapDialog:any;
    isMap:any;
    overlays: any = [];
    optionsMap:any
    randomColorCode:any
    question:any
    onlyQuestions:any

    ngOnInit() {
        this.optionsMap = {
            center: {lat: 28.3912886, lng: 77.064901},
            zoom: 12
        };
        this.route.params.subscribe((params: any) => {
            var surveyId = params['id'];
            if (surveyId) {
                this.surveyService.getSurveyById(surveyId).subscribe((res) => {
                    this.surveyByIdResponse = res;
                    if (res.survey.schema) {
                        const survey = new Model(res.survey.schema);
                        this.surveyService.getMetricsForSurveyId(surveyId).subscribe((res: any) => {
                            this.dataFromServer = res;
                           
                            const allQuestions = survey.getAllQuestions();
                            this.onlyQuestions=allQuestions
                            console.log(allQuestions,"allQuestions")
                            allQuestions.map((e,i)=>{
                                this.questions?.push({name:i+1,code:e.name})
                                // console.log(this.questions,"this.questions21333")
                            })
                            // console.log(this.questions,"this.questions21333")
                            allQuestions.map((e,i)=>{
                                e.title=`${i+1}. ${e.title}`
                            })
                            this.tabsInfo = [
                                {
                                    name: "Customer Segmentation",
                                    questions: ["customer_role", "start_using"],
                                    vizPanel: undefined
                                },
                                {
                                    name: "Net Promoter Score",
                                    questions: ["useproduct", "product_discovering", "uselibraries"],
                                    vizPanel: undefined
                                },
                                {
                                    name: "Frameworks and Devices",
                                    questions: [
                                        "javascript_frameworks",
                                        "backend_language",
                                        "supported_devices"
                                    ],
                                    vizPanel: undefined
                                }
                            ];

                            for (var i = 0; i < this.tabsInfo.length; i++) {
                                const tab: any = this.tabsInfo[i];
                                // const questions = allQuestions.filter(question => tab.questions.indexOf(question.name) > -1);
                                const vizPanelOptions = {
                                    haveCommercialLicense: true
                                };
                                console.log(this.dataFromServer,"allQuestions")
                                tab.vizPanel = new VisualizationPanel(allQuestions, this.dataFromServer, vizPanelOptions);
                                console.log(tab.vizPanel,"tab.vizPanel")
                                
                                // tab.visPanel.visualizers.registerToolbarItem("my-toolbar-button", () => {
                                //     return DocumentHelper.createButton(
                                //       // A button click event handler
                                //       () => {
                                //         alert("Custom toolbar button is clicked");
                                //       },
                                //       // Button caption
                                //       "Button"
                                //     );
                                //   });
                            }
                            this.renderContainer(0);
                        }, (err: any) => {
                            this.messageService.add({ severity: 'error', summary: 'Error', detail: err.error.message, life: 3000 });
                        });
                    } else {
                        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Failed to fetch Survey Schema', life: 3000 });
                    }
                }, (err) => {
                    this.messageService.add({ severity: 'error', summary: 'Error', detail: err.error.message, life: 3000 });
                });
            } else {
                this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Invalid Survey ID (or) ID not Found', life: 3000 });
            }
        });

        const documentStyle = getComputedStyle(document.documentElement);
        const textColor = documentStyle.getPropertyValue('--text-color');
        const textColorSecondary = documentStyle.getPropertyValue('--text-color-secondary');
        const surfaceBorder = documentStyle.getPropertyValue('--surface-border');
        this.data = {
            labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
            datasets: [
                {
                    type: 'bar',
                    label: 'Dataset 1',
                    backgroundColor: documentStyle.getPropertyValue('--blue-700'),
                    data: [50, 25, 12, 48, 90, 76, 42]
                },
                {
                    type: 'bar',
                    label: 'Dataset 2',
                    backgroundColor: documentStyle.getPropertyValue('--blue-500'),
                    data: [21, 84, 24, 75, 37, 65, 34]
                },
                {
                    type: 'bar',
                    label: 'Dataset 3',
                    backgroundColor: documentStyle.getPropertyValue('--blue-100'),
                    data: [41, 52, 24, 74, 23, 21, 32]
                }
            ]
        };

        this.options = {
            maintainAspectRatio: false,
            aspectRatio: 0.8,
            plugins: {
                tooltips: {
                    mode: 'index',
                    intersect: false
                },
                legend: {
                    labels: {
                        color: textColor
                    }
                }
            },
            scales: {
                x: {
                    stacked: true,
                    ticks: {
                        color: textColorSecondary
                    },
                    grid: {
                        color: surfaceBorder,
                        drawBorder: false
                    }
                },
                y: {
                    stacked: true,
                    ticks: {
                        color: textColorSecondary
                    },
                    grid: {
                        color: surfaceBorder,
                        drawBorder: false
                    }
                }
            }
        };

        this.items = [
            {
                label: 'Options',
                items: [
                    {
                        label: 'Update Update Update Update Update Update ',
                        icon: 'pi pi-refresh',
                        command: () => {
                        }
                    },
                    {
                        label: 'Delete',
                        icon: 'pi pi-times',
                        command: () => {
                        }
                    }
                ]
            },
            {
                label: 'Navigate',
                items: [
                    {
                        label: 'Angular',
                        icon: 'pi pi-external-link',
                        url: 'http://angular.io'
                    },
                    {
                        label: 'Router',
                        icon: 'pi pi-upload',
                        routerLink: '/fileupload'
                    }
                ]
            }
        ];
    }
    renderContainer(index: number) {
        const el = document.getElementById("surveyDashboardContainer");
        if (el) {
            el.innerHTML = "";
            this.tabsInfo[index].vizPanel.render(el);
        }
    }

    chartDataSelect() {
        throw new Error('Method not implemented.');
    }

    generatePDF() {

        // const surveyDashboardContainer:any = document.getElementById('surveyDashboardContainer');

        // // Use html2canvas to capture the HTML as an image
        // html2canvas(surveyDashboardContainer).then((canvas) => {
        //     // Convert the canvas to an image data URL
        //     const imageData = canvas.toDataURL('image/jpeg');

        //     // Create a new <a> element to download the image
        //     const downloadLink = document.createElement('a');
        //     downloadLink.href = imageData;
        //     downloadLink.download = 'survey_dashboard.png';

        //     // Trigger a click event on the download link to start the download
        //     downloadLink.click();
        // });
    }
    onMetricMap(){
        this.mapDialog=true
    }
    onCloseDialog(){
        this.mapDialog=false
        this.isMap=false
        this.overlays=[]
        this.selectedQuestion=''
        this.question=''
    }
    onQuestionChange(){
        this.overlays=[]
        this.onlyQuestions.map((e:any)=>{
            if(e.name==this.selectedQuestion.code){
                this.question=e.title
            }
        })
        console.log(this.selectedQuestion, "selectedQuestion")
        this.isMap = true;
        let data=this.selectedQuestion.code
        // console.log(data,"data")
        this.dataFromServer.sort(function(a, b) {
            return a[data].localeCompare(b[data])
        });
        // console.log( this.dataFromServer)
        let temp= ''
        // console.log(temp,"temp$$$$")
        this.dataFromServer.map((e:any,i) => {
            // console.log( Number(e.latitude))
            if(temp==e[data]){

            }
            else{
                temp=e[data]
                this.randomColorCode = this.generateRandomColorCode();
            }
            e.latitude=parseFloat(e.latitude);
            e.longitude=parseFloat(e.longitude)
            if(i==0){
                this.optionsMap= {
                    center: {lat:  e.latitude, lng:  e.longitude},
                    zoom: 5
                };
            }
            
            this.overlays.push(new google.maps.Marker({
                position: { lat: e.latitude , lng: e.longitude  },title:e[data],
                icon:  `https://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=|${this.randomColorCode}`,

            }
            ))
           
        })
        // console.log(this.overlays,"this.overlays")
    }
    getRandomNumberColor(min: number, max: number) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
      }
       generateRandomColorCode(): string {
        const r = this.getRandomNumberColor(0, 255).toString(16).padStart(2, '0');
        const g = this.getRandomNumberColor(0, 255).toString(16).padStart(2, '0');
        const b = this.getRandomNumberColor(0, 255).toString(16).padStart(2, '0');
        return r + g + b;
      }

}
