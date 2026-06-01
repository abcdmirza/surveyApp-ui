import { ChangeDetectorRef, Component, NgZone } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MessageService } from 'primeng/api';
import { AuthService } from 'src/app/services/auth.service';
import { SurveyService } from 'src/app/services/survey.service';
import { UserService } from 'src/app/services/user.service';
@Component({
    selector: 'app-add-or-remove-agents',
    templateUrl: './add-or-remove-agents.component.html',
    styleUrls: ['./add-or-remove-agents.component.scss'],
})
export class AddOrRemoveAgentsComponent {
    surveyList: any;
    agentsDetailsById: any;
    surveyId: any;
    currentAgents: any;
    userList: any;
    selectedUsers: any[] = [];
    selectedAgents: any[] = [];
    agentIdToRemove: any;
    agentIdToAdd: any;
    surveyTitle: any;
    addedAgents: any[] = [];

    constructor(
        private userService: UserService,
        private ngZone: NgZone,
        private cdr: ChangeDetectorRef,
        private route: ActivatedRoute,
        private messageService: MessageService,
        private surveyService: SurveyService
    ) {}

    ngOnInit() {
        this.getAgents();
        this.route.params.subscribe((params: any) => {
            this.surveyId = params['id'];
            console.log(this.surveyId, 'surveyId');
            if (this.surveyId) {
                this.getExistingAgents();
            }
        });
    }

    getExistingAgents() {
        this.surveyService.getSurveyById(this.surveyId).subscribe(
            (res) => {
                this.currentAgents = res?.survey?.current_agents;
                this.surveyTitle = res?.survey?.schema.title;

                // Store the added agents separately
                this.addedAgents = [...this.currentAgents];

                console.log(this.surveyList, 'surveyList');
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


    getAgents() {
        this.userService.getAgents().subscribe(
            (res) => {
                // Filter out the added agents
                this.userList = res?.results.filter((agent:any) => {
                    // Check if the agent is not in the addedAgents array
                    return !this.addedAgents.some((addedAgent) => addedAgent._id === agent.id);
                });

                console.log(this.userList, 'userList');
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


    // addAgents() {
    //     if (this.agentIdToAdd && this.userList) {
    //         const agentIndex = this.userList.findIndex((agent: { id: any; }) => agent.id === this.agentIdToAdd);

    //         if (agentIndex !== -1) {
    //             const agent = this.userList[agentIndex];
    //             const body = {
    //                 data: {
    //                     _id: agent.id,
    //                 },
    //             };

    //             this.surveyService.addAgentsToSurvey(body, this.surveyId).subscribe(
    //                 (res) => {
    //                     const response = res?.surveys;
    //                     console.log(response, 'addedAgent');

    //                     this.currentAgents.push(agent); // Add the agent to the currentAgents array
    //                     this.agentIdToAdd = null; // Reset agentIdToAdd

    //                     // Remove the added agent from the userList array
    //                     this.userList = this.userList.filter((item: { id: any; }) => item.id !== agent.id);

    //                     this.cdr.detectChanges();
    //                 },
    //                 (err) => {
    //                     this.messageService.add({
    //                         severity: 'error',
    //                         summary: 'Error',
    //                         detail: err.error.message,
    //                         life: 5000,
    //                     });
    //                 }
    //             );
    //         }
    //     }
    // }


    // RemoveAgents() {
    //     if (this.agentIdToRemove && this.currentAgents) {
    //         const agentIndex = this.currentAgents.findIndex((agent: { _id: any; }) => agent._id === this.agentIdToRemove);

    //         if (agentIndex !== -1) {
    //             const agent = this.currentAgents[agentIndex];
    //             const body = {
    //                 data: {
    //                     _id: agent._id,
    //                 },
    //             };

    //             this.surveyService.removeAgentsFromSurvey(body, this.surveyId).subscribe(
    //                 (res) => {
    //                     const response = res?.surveys;
    //                     console.log(response, 'removedAgent');

    //                     this.userList.push(agent); // Add the agent back to the userList array
    //                     this.agentIdToRemove = null; // Reset agentIdToRemove

    //                     this.currentAgents.splice(agentIndex, 1); // Remove the agent from the currentAgents array

    //                     this.cdr.detectChanges();
    //                 },
    //                 (err) => {
    //                     this.messageService.add({
    //                         severity: 'error',
    //                         summary: 'Error',
    //                         detail: err.error.message,
    //                         life: 5000,
    //                     });
    //                 }
    //             );
    //         }
    //     }
    // }
    // addAgents() {
    //     if (this.agentIdToAdd && this.userList) {
    //       const agentToAdd = this.userList.find((agent: { id: any; }) => agent.id === this.agentIdToAdd);

    //       if (agentToAdd) {
    //         const body = {
    //           data: {
    //             _id: agentToAdd.id,
    //           },
    //         };

    //         this.surveyService.addAgentsToSurvey(body, this.surveyId).subscribe(
    //           (res) => {
    //             const response = res?.surveys;
    //             console.log(response, 'addedAgent');

    //             // Update currentAgents array
    //             this.currentAgents = [...this.currentAgents, agentToAdd];

    //             // Remove agent from userList array
    //             this.userList = this.userList.filter((agent: { id: any; }) => agent.id !== agentToAdd.id);

    //             this.agentIdToAdd = null; // Reset agentIdToAdd

    //             this.cdr.detectChanges();
    //           },
    //           (err) => {
    //             this.messageService.add({
    //               severity: 'error',
    //               summary: 'Error',
    //               detail: err.error.message,
    //               life: 5000,
    //             });
    //           }
    //         );
    //       }
    //     }
    //   }
    //   RemoveAgents() {
    //     if (this.agentIdToRemove && this.currentAgents) {
    //       const agentToRemove = this.currentAgents.find((agent: { _id: any; }) => agent._id === this.agentIdToRemove);

    //       if (agentToRemove) {
    //         const body = {
    //           data: {
    //             _id: agentToRemove._id,
    //           },
    //         };

    //         this.surveyService.removeAgentsFromSurvey(body, this.surveyId).subscribe(
    //           (res) => {
    //             const response = res?.surveys;
    //             console.log(response, 'removedAgent');

    //             // Remove agent from currentAgents array
    //             this.currentAgents = this.currentAgents.filter((agent: { _id: any; }) => agent._id !== agentToRemove._id);

    //             // Add agent back to userList array
    //             this.userList = [...this.userList, agentToRemove];

    //             this.agentIdToRemove = null; // Reset agentIdToRemove

    //             this.cdr.detectChanges();
    //           },
    //           (err) => {
    //             this.messageService.add({
    //               severity: 'error',
    //               summary: 'Error',
    //               detail: err.error.message,
    //               life: 5000,
    //             });
    //           }
    //         );
    //       }
    //     }
    //   }
    addAgents() {
        if (this.agentIdToAdd && this.userList) {
          const agentToAddIndex = this.userList.findIndex((agent: { id: any; }) => agent.id === this.agentIdToAdd);

          if (agentToAddIndex !== -1) {
            const agentToAdd = this.userList[agentToAddIndex];

            const body = {
              data: {
                _id: agentToAdd.id,
              },
            };

            this.surveyService.addAgentsToSurvey(body, this.surveyId).subscribe(
              (res) => {
                const response = res?.surveys;
                console.log(response, 'addedAgent');

                // Add agent to currentAgents array
                this.currentAgents.push(agentToAdd);

                // Remove agent from userList array
                this.userList.splice(agentToAddIndex, 1);

                this.agentIdToAdd = null; // Reset agentIdToAdd

                this.cdr.detectChanges();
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
      }
      RemoveAgents() {
        if (this.agentIdToRemove && this.currentAgents) {
          const agentToRemoveIndex = this.currentAgents.findIndex((agent: { _id: any; }) => agent._id === this.agentIdToRemove);

          if (agentToRemoveIndex !== -1) {
            const agentToRemove = this.currentAgents[agentToRemoveIndex];

            const body = {
              data: {
                _id: agentToRemove._id,
              },
            };

            this.surveyService.removeAgentsFromSurvey(body, this.surveyId).subscribe(
              (res) => {
                const response = res?.surveys;
                console.log(response, 'removedAgent');

                // Remove agent from currentAgents array
                this.currentAgents.splice(agentToRemoveIndex, 1);

                // Add agent back to userList array if it doesn't already exist
                const agentExists = this.userList.some((agent: { id: any; }) => agent.id === agentToRemove.id);
                if (!agentExists) {
                  this.userList.push(agentToRemove);
                }

                this.agentIdToRemove = null; // Reset agentIdToRemove

                this.cdr.detectChanges();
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
      }


















}
