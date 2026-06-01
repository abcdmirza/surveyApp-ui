import { Component, OnDestroy, OnInit } from '@angular/core';
import { ConfirmationService, MenuItem, MessageService } from 'primeng/api';
import { Subscription } from 'rxjs';
import { Product } from 'src/app/demo/api/product';
import { ProductService } from 'src/app/demo/service/product.service';
import { LayoutService } from 'src/app/layout/service/app.layout.service';
import { DomainsService } from 'src/app/services/domains.service';
import { SurveyService } from 'src/app/services/survey.service';
import { UserService } from 'src/app/services/user.service';
import * as Constants from 'src/app/utils/constants';

@Component({
    selector: 'app-homepage-tenant',
    templateUrl: './homepage-tenant.component.html',
    styleUrls: ['./homepage-tenant.component.scss']
})
export class HomepageTenantComponent implements OnInit, OnDestroy {

    showPlanLabel: boolean = false;
    showQuotaLabel: boolean = false;
    customDomainName: string;

    colorCodes = [
        {
            text: 'text-orange-500',
            background: 'bg-orange-500'
        },
        {
            text: 'text-cyan-500',
            background: 'bg-cyan-500'
        },
        {
            text: 'text-pink-500',
            background: 'bg-pink-500'
        },
        {
            text: 'text-green-500',
            background: 'bg-green-500'
        },
        {
            text: 'text-purple-500',
            background: 'bg-purple-500'
        },
        {
            text: 'text-teal-500',
            background: 'bg-teal-500'
        },
    ];

    items!: MenuItem[];

    products!: Product[];

    chartData: any;

    chartOptions: any;

    subscription!: Subscription;
    loginResponse: any;
    surveyList: any = [];
    domainList: any;
    surveyId: any;
    liveSurveyTrackerRes: any;

    constructor(private surveyService: SurveyService, private userService: UserService, private productService: ProductService, public layoutService: LayoutService, private confirmationService: ConfirmationService, private messageService: MessageService, private domainsService: DomainsService) {
        this.subscription = this.layoutService.configUpdate$.subscribe(() => {
            this.initChart();
        });
    }

    ngOnInit() {
        const tokenKey = sessionStorage.getItem(Constants.TOKEN_KEY);
        if (tokenKey) {
            this.loginResponse = JSON.parse(tokenKey);
        }
        this.initChart();
        this.productService.getProductsSmall().then(data => this.products = data);
        this.items = [
            { label: 'Add New', icon: 'pi pi-fw pi-plus' },
            { label: 'Remove', icon: 'pi pi-fw pi-minus' }
        ];
        this.userService.getInitData().subscribe();
        this.surveyService.getSurveyList().subscribe((res) => {
            this.surveyList = res.surveys;
        }, (err) => {
            this.messageService.add({ severity: 'error', summary: 'Error', detail: err.error.message, life: 5000 });
        });
        this.getDomains();
        this.getLiveSurveyTrackerData();

    }

    getDomains() {
        this.domainsService.getAllDomains().subscribe((res) => {
            this.domainList = res;
        }, (err) => {
            this.messageService.add({ severity: 'error', summary: 'Error', detail: err.error.message, life: 5000 });
        });
    }

    initChart() {
        const documentStyle = getComputedStyle(document.documentElement);
        const textColor = documentStyle.getPropertyValue('--text-color');
        const textColorSecondary = documentStyle.getPropertyValue('--text-color-secondary');
        const surfaceBorder = documentStyle.getPropertyValue('--surface-border');

        this.chartData = {
            labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
            datasets: [
                {
                    label: 'First Dataset',
                    data: [65, 59, 80, 81, 56, 55, 40],
                    fill: false,
                    backgroundColor: documentStyle.getPropertyValue('--bluegray-700'),
                    borderColor: documentStyle.getPropertyValue('--bluegray-700'),
                    tension: .4
                },
                {
                    label: 'Second Dataset',
                    data: [28, 48, 40, 19, 86, 27, 90],
                    fill: false,
                    backgroundColor: documentStyle.getPropertyValue('--green-600'),
                    borderColor: documentStyle.getPropertyValue('--green-600'),
                    tension: .4
                }
            ]
        };

        this.chartOptions = {
            plugins: {
                legend: {
                    labels: {
                        color: textColor
                    }
                }
            },
            scales: {
                x: {
                    ticks: {
                        color: textColorSecondary
                    },
                    grid: {
                        color: surfaceBorder,
                        drawBorder: false
                    }
                },
                y: {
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
    }

    createTenantDomain() {

        this.confirmationService.confirm({
            message: `Are you sure you want to create domain ${this.customDomainName}.pieous.ai?`,
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.domainsService.createNewTenantDomain(this.customDomainName).subscribe((res) => {
                    this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Created', life: 3000 });
                    this.customDomainName = undefined as any;
                    this.getDomains();
                }, (err) => {
                    this.messageService.add({ severity: 'error', summary: 'Error', detail: err.error.message, life: 5000 });
                });
            }
        });
    }

    ngOnDestroy() {
        if (this.subscription) {
            this.subscription.unsubscribe();
        }
    }

    getLiveSurveyTrackerData(){
        this.surveyService.getLiveSurveyTracker().subscribe(
            (res) => {
                this.liveSurveyTrackerRes = res?.response
                console.log(this.liveSurveyTrackerRes, 'liveSurveyTracker');

            },
            (err) => {
                this.messageService.add({
                    severity: 'error',
                    summary: 'Error',
                    detail: err.error.message,
                    life: 5000,
                });
            }
        );
    }
}
