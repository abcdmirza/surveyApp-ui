import { Component, OnInit ,CUSTOM_ELEMENTS_SCHEMA ,ViewChild,ElementRef } from '@angular/core';
import { Router } from '@angular/router';
import { SurveyService } from 'src/app/services/survey.service';
import {GMapModule} from 'primeng/gmap';
import { Table } from 'primeng/table';

@Component({
    selector: 'app-my-surveys',
    templateUrl: './my-surveys.component.html',
    styleUrls: ['./my-surveys.component.scss']
})
export class MySurveysComponent implements OnInit {
    @ViewChild('responseMapTable ', { static: true })responseMapTable: Table;
    @ViewChild('agentMapTable', { static: true }) agentMapTable: Table;
    //   responseMapTable:Table;
    //   agentMapTable:Table;
      requiredData:any = [];
      requiredAgentData:any=[]
      geoCords=[]

    surveyList: any;

    customers: any[];

    selectedCustomers: any[];

    representatives: any[];

    statuses: any[];

    loading: boolean = true;

    activityValues: number[] = [0, 100];

    showCreateFormDialog: boolean;

    selectedSurveyType: any;
    responseDialog:boolean;
    options: any;
    overlays: any = [];
    agentDialog:boolean;
    optionsAgent:any;
    overlaysAgent: any = [];
    a:any
    filterData:any
    surveyTypes: any[] = [
        { name: 'Corporate', key: 'C' },
        { name: 'Political', key: 'P' }
    ];
    agentfullList:any
    isAgentSelected:boolean;
    startDate:Date;
    endDate:Date;
    selectedService:any
    isMap:boolean
    isMapAgent:boolean
    randomColorCode:any
    constructor(private router: Router, private surveyService: SurveyService) {

    }

    ngOnInit(): void {
        
        
        
        this.surveyService.getSurveyList().subscribe((res) => {
           // // console.log(res.surveys,"res.surveys")
            this.surveyList = res.surveys;
            this.loading = false;
        }, (err) => {
            console.error(err);
        });
        
        // this.options = {
        //     center: {lat: 28.3912886, lng: 77.064901},
        //     zoom: 12
        // };
        // this.optionsAgent = {
        //     center: {lat: 28.3912886, lng: 77.064901},
        //     zoom: 8
        // };
        // this.array.map(e=>{
        //    this.requiredData.push({id:e._id.$oid,agentId:e.agent.$oid,type:e.type,subType:e.subType,createdDate:e.createdAt.$date,updatedDate:e.updatedAt.$date,lat: e.latitude, lng: e.longitude})
        //     // this.overlays.push(new google.maps.Marker({position: {lat: e.latitude, lng: e.longitude}}) )
        // })
        // console.log(this.requiredData,"requiredData")
        
        // this.overlays = [
        //     new google.maps.Marker({position: {lat: 36.879466, lng: 30.667648}}),
        //     new google.maps.Marker({position: {lat: 36.883707, lng: 30.689216}}),
        //     new google.maps.Marker({position: {lat: 36.885233, lng: 30.702323}}),
        //     new google.maps.Marker({position: {lat: 36.885233, lng: 30.702323}}),
        //     new google.maps.Marker({position: {lat: 36.885233, lng: 30.712323}}),
        //     new google.maps.Marker({position: {lat: 36.985233, lng: 30.702323}}),
        //     new google.maps.Marker({position: {lat: 36.085233, lng: 30.602323}}),
           
        // ];
        // console.log(this.overlays,"this.overlays")

        this.representatives = [
            { name: 'Amy Elsner', image: 'amyelsner.png' },
            { name: 'Anna Fali', image: 'annafali.png' },
            { name: 'Asiya Javayant', image: 'asiyajavayant.png' },
            { name: 'Bernardo Dominic', image: 'bernardodominic.png' },
            { name: 'Elwin Sharvill', image: 'elwinsharvill.png' },
            { name: 'Ioni Bowcher', image: 'ionibowcher.png' },
            { name: 'Ivan Magalhaes', image: 'ivanmagalhaes.png' },
            { name: 'Onyama Limba', image: 'onyamalimba.png' },
            { name: 'Stephen Shaw', image: 'stephenshaw.png' },
            { name: 'Xuxue Feng', image: 'xuxuefeng.png' }
        ];

        this.statuses = [
            { label: 'Unqualified', value: 'unqualified' },
            { label: 'Qualified', value: 'qualified' },
            { label: 'New', value: 'new' },
            { label: 'Negotiation', value: 'negotiation' },
            { label: 'Renewal', value: 'renewal' },
            { label: 'Proposal', value: 'proposal' }
        ];
        console.log(this.surveyList,"surveyList")
    }

    createNewSurvey() {
        this.showCreateFormDialog = true;
        // this.router.navigateByUrl('/survey-forms/create');
    }

    runSurvey(item: any) {
        this.router.navigateByUrl('/survey-forms/slug/' + item.id);
    }

    viewMetrics(item:any){
        this.router.navigateByUrl('/survey-forms/metrics/' + item.id);
    }

    copyItemLink(item: any) {
        navigator.clipboard.writeText('http://localhost:4200/#/survey/' + item.id);
    }

    getRandomNumber(): number {
        return Math.floor(Math.random() * 100) + 1;
    }

    getSeverity(status: any) {
        switch (status) {
            case 'unqualified':
                return 'danger';
            case 'qualified':
                return 'success';
            case 'new':
                return 'info';
            case 'negotiation':
                return 'warning';
            case 'renewal':
                return 'asd';
            default:
                return 'asd';
        }
    }
    editSurvey(item:any){
      this.router.navigateByUrl('/survey-forms/create/'+ item.id);
      console.log(item.id,"id")

    }
    addOrRemoveAgent(item:any){
      this.router.navigateByUrl('/survey-forms/addOrRemoveAgents/'+ item.id);
    }

    getResponseMap(id:any){
        this.surveyService.getresponseMapList(id).subscribe((res) => {
            res.map((e:any)=>{
                e.agentId=e.agent?.id
                e.agentName=e.agent?.name
                e.agentNumber=e.agent?.mobile
             if(e.agent){
                this.requiredData.push(e)
             }
            })
        //    this.requiredData=res
        //    e.registerationDate_filter=e.registerationDate.toString().substring(4, 24)
           console.log(this.requiredData)
           let x=0//for centroid location 
           let y=0
           this.requiredData.map((e:any)=>{
            x=x+e.latitude;
            y=y+e.longitude
           })
           x=x/this.requiredData.length
           y=y/this.requiredData.length
           this.requiredData.map((e:any,i:any)=>{
            if(i==0){
                this.options = {
                    center: {lat: x, lng: y},
                    zoom: 5
                };
                console.log(this.options,"options")
                this.isMap=true
            }
            
            
            e.createdAt=new Date(e.createdAt)
            e.createdAt_filter=e.createdAt.toString().substring(4, 24)
            e.updatedAt=new Date(e.updatedAt)
            e.updatedAt_filter=e.updatedAt.toString().substring(4, 24)
            
            if(e.serialNumber==1){
                this.randomColorCode = this.generateRandomColorCode();
            }
             
            console.log(this.randomColorCode,"randomColorCode")
            this.overlays.push(new google.maps.Marker({position: {lat: e.latitude, lng: e.longitude},title: `${e.createdAt_filter}-${e.agentName}`,
            icon:  `https://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=|${this.randomColorCode}`,
                
             }
            ) )

        })
        console.log(this.overlays,"this.overlays")
        }, (err) => {
            console.error(err);
        });
        // console.log(this.responseMapTable)
    }
    getAgentMap(id:any){
        this.surveyService.getAgentMapList(id).subscribe((res:any) => {
            this.requiredAgentData=[]
            this.requiredAgentData=res
            
        //    this.requiredData=res
        //    e.registerationDate_filter=e.registerationDate.toString().substring(4, 24)
        //    console.log(this.requiredAgentData,"requiredAgentData")
        this.overlaysAgent=[]
        let x=0//for centroid location 
           let y=0
           this.requiredAgentData.map((e:any)=>{
            x=x+e.latitude;
            y=y+e.longitude
           })
           x=x/this.requiredAgentData.length
           y=y/this.requiredAgentData.length
        //    console.log(x,y,"xyyyy")
           this.requiredAgentData.map((e:any,i:any)=>{
            if(i==0){
                this.optionsAgent = {
                    center: {lat: x, lng: y},
                    zoom: 8
                };
                console.log(this.options,"options")
                this.isMapAgent=true
            }

            e.timeSinceLastResponse=e.timeSinceLastResponse/1000
            if( e.timeSinceLastResponse<60){
                 e.timeSinceLastResponseValue=`${Math.floor(e.timeSinceLastResponse)} sec ago`
            }
            else if(e.timeSinceLastResponse/60<60){
                e.timeSinceLastResponseValue=`${Math.floor(e.timeSinceLastResponse/60)} mins ago`
            }
            else if(e.timeSinceLastResponse/3600<24){
                e.timeSinceLastResponseValue=`${Math.floor(e.timeSinceLastResponse/3600)} hrs ago`
            }
            else if(e.timeSinceLastResponse/3600>=24){
                e.timeSinceLastResponseValue=`${Math.floor(e.timeSinceLastResponse/86400)} Days ago`
            }
            
            e.agentName=e.agent.name
            e.agentId=e.agent._id
            e.agentNumber=e.agent.mobile
            e.createdAt=new Date(e.createdAt)
            console.log(e.createdAt)
            e.createdAt_filter=e.createdAt.toString().substring(4, 24)
            e.updatedAt=new Date(e.updatedAt)
            e.updatedAt_filter=e.updatedAt.toString().substring(4, 24)
            let title=`${e.createdAt_filter}-${e.agentName}`
           
                this.randomColorCode = this.generateRandomColorCode();
              console.log(this.randomColorCode,"this.randomColorCode")
            this.overlaysAgent.push(new google.maps.Marker({position: {lat: e.latitude, lng: e.longitude},
                title: `${e.createdAt_filter}-${e.agentName}`,
                icon:  `https://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=|${this.randomColorCode}`,
            
            }   ) )
        })
        console.log( this.overlaysAgent," this.overlaysAgent")
        }, (err:any) => {
            console.error(err);
        });

    }
    showresponseDialog(id:any){
        this.responseMapTable.reset();
        this.responseMapTable.clear();
        this.responseDialog=true
        this.getResponseMap(id)
        
        // console.log(this.responseMapTable,"responseMapTable")
    }
    showAgentDialog(id:any){
        this.selectedService=id
        this.responseMapTable.reset();
        this.responseMapTable.clear();
        this.agentDialog=true
        this.getAgentMap(id)
        // console.log(this.responseMapTable,"responseMapTable")
    }
    tableDataFunction(){
        // console.log("calledklhlcuig")
        // console.log(this.responseMapTable)
        this.overlays=[]
        if(this.responseMapTable.filteredValue){
            let x=0//for centroid location 
           let y=0
           this.responseMapTable.filteredValue.map((e:any)=>{
            x=x+e.latitude;
            y=y+e.longitude
           })
           x=x/this.responseMapTable.filteredValue.length
           y=y/this.responseMapTable.filteredValue.length
            this.responseMapTable.filteredValue.map((e,i)=>{
                if(i==0){
                    this.options = {
                        center: {lat: x, lng: y},
                        zoom: 8
                    };
                    // console.log(this.options)
                }
                if(e.serialNumber==1){
                    this.randomColorCode = this.generateRandomColorCode();
                }
                this.overlays.push(new google.maps.Marker({position: {lat: e.latitude, lng: e.longitude},title: `${e.createdAt_filter}-${e.agentName}`,
            icon:  `https://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=|${this.randomColorCode}`,
                
             }
            ) )
    
            })
        }
        else{
            this.requiredData.map((e:any,i:any)=>{
                if(i==0){
                    this.options = {
                        center: {lat: e.latitude, lng: e.longitude},
                        zoom: 8
                    };
                }
                if(e.serialNumber==1){
                    this.randomColorCode = this.generateRandomColorCode();
                }
                this.overlays.push(new google.maps.Marker({position: {lat: e.latitude, lng: e.longitude},title: `${e.createdAt_filter}-${e.agentName}`,
                icon:  `https://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=|${this.randomColorCode}`,
                    
                 }
                ) )
            })
        }
        
    }
    onCloseDialog() {
        this.responseDialog = false;
        this.responseMapTable.reset();
        this.responseMapTable.clear();
        this.agentMapTable.reset()
        this.agentMapTable.clear()
        this.requiredData=[]
        this.requiredAgentData=[]
        this.selectedService=''
        this.a=''
    //    console.log(this.responseMapTable.filters,"this.responseMapTable.filters") 
        
        
      }
      agentMapData(){
        this.isAgentSelected=false
        console.log(this.agentMapTable,"agentMapTable")
       this.filterData= this.agentMapTable?.filters['agentNumber']
        if( this.filterData[0]?.value){
            let id=''
            this.agentMapTable.filteredValue.map(e=>{
                if(this.filterData[0]?.value==e.agentNumber){
                    let data={
                        'agent': e.agentId,
                        'survey': this.selectedService,
                        'fromDate': '',
                        'toDate': ''
                    }
                    let reqBody={
                        'data':data
                    }
                    this.surveyService.getAgentfullList(reqBody).subscribe((res) => {
                        this.agentfullList=res.userTrackers
                        this.overlaysAgent=[]
                        this.agentfullList.map((e:any)=>{
                            e.createdAt=new Date(e.createdAt)
                            e.createdAt_filter=e.createdAt.toString().substring(4, 24)
                            this.overlaysAgent.push(new google.maps.Marker({position: {lat: e.latitude, lng: e.longitude},title:e.createdAt_filter}) )
                        })
                        console.log(this.overlaysAgent,"this.overlaysAgent")
                        console.log(this.agentfullList,"agentfullList")
                        this.isAgentSelected=true
                    }, (err) => {
                        console.error(err);
                    });
                }
                
            })
        }
        else if(this.agentMapTable?.filteredValue?.length==1){
            let data={
                'agent': this.agentMapTable.filteredValue[0].agentId,
                'survey': this.selectedService,
                'fromDate': '',
                'toDate': ''
            }
            let reqBody={
                'data':data
            }
            this.surveyService.getAgentfullList(reqBody).subscribe((res) => {
                this.agentfullList=res.userTrackers
                this.overlaysAgent=[]
                this.agentfullList.map((e:any)=>{
                    e.createdAt=new Date(e.createdAt)
                    e.createdAt_filter=e.createdAt.toString().substring(4, 24)
                    this.overlaysAgent.push(new google.maps.Marker({position: {lat: e.latitude, lng: e.longitude},title:e.createdAt_filter}) )
                })
                console.log(this.overlaysAgent,"this.overlaysAgent")
                console.log(this.agentfullList,"agentfullList")
                this.isAgentSelected=true
            
            }, (err) => {
                console.error(err);
            });

        }
        else{
            this.isAgentSelected=false
            this.overlaysAgent=[]
            this.agentMapTable._value.map(e=>{
                this.randomColorCode = this.generateRandomColorCode();
                this.overlaysAgent.push(new google.maps.Marker({position: {lat: e.latitude, lng: e.longitude},title: `${e.createdAt_filter}-${e.agentName}`,icon:`https://chart.apis.google.com/chart?chst=d_map_pin_letter&chld=|${this.randomColorCode}`}) )
            })

        }
        

      }
      filterByDate(){
        console.log(this.startDate,"start",this.endDate,"endd")
        // const startDate1=this.startDate
        // const endDate1=
        this.startDate.setHours( this.startDate.getHours() + 5)
        let sDate=  this.startDate.setMinutes(this.startDate.getMinutes()+30);
        this.endDate.setHours( this.endDate.getHours() + 5);
        let eDate=this.endDate.setMinutes(this.endDate.getMinutes()+30);
        let data={
            agent: this.agentMapTable?.filteredValue[0]?.agentId,
            survey: this.selectedService,
            fromDate: new Date(sDate).toISOString(),
            toDate:  new Date(eDate).toISOString()
        }
        console.log(data.fromDate,"startPayload",data.toDate,"endPayload")
        let reqBody={
            'data':data
        }
        console.log()
        this.surveyService.getAgentfullList(reqBody).subscribe((res) => {
            this.agentfullList=res.userTrackers
            this.overlaysAgent=[]
            this.agentfullList.map((e:any)=>{
                e.createdAt=new Date(e.createdAt)
                console.log(e.createdAt)
                e.createdAt_filter=e.createdAt.toString().substring(4, 24)
                this.overlaysAgent.push(new google.maps.Marker({position: {lat: e.latitude, lng: e.longitude}, title:e.createdAt_filter}) )
            })
            console.log(this.overlaysAgent,"this.overlaysAgent")
            console.log(this.agentfullList,"agentfullList")
        
        }, (err) => {
            console.error(err);
        });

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
