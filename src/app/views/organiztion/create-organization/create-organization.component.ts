import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { OrganizationService } from 'src/app/services/organization.service';
import { SessionStorageService } from 'src/app/services/session-storage.service';
import { UserService } from 'src/app/services/user.service';
import * as Constants from 'src/app/utils/constants';

interface CreateOrgBody {
    data: {
        parent: any;
        createdBy: any;
        name: any;
        description: any;
        display_name: any;
        isTop: boolean;
        level: number;
        root?: any;
    };
}

@Component({
    selector: 'app-create-organization',
    templateUrl: './create-organization.component.html',
    styleUrls: ['./create-organization.component.scss'],
})
export class CreateOrganizationComponent {
    displayDropdown = false;
    displayCheckbox = true;
    dropdownValues: any[] = [];
    submitted: boolean = false;
    name: any;
    shortName: any;
    description: any;
    selectedValue: any = null;
    userId: any;
    userData: any;
    selectedParentId: any;
    checkboxClicked: boolean = false;
    isTopValue: boolean = true;
    rootValue: any;
    body: {
        data: {
            parent: any;
            createdBy: any;
            name: any;
            description: any;
            display_name: any;
            isTop: false;
            level: number;
            root: any;
        };
    };
    selectedLevel: any;
    selectedRoot: any;

    constructor(
        public orgService: OrganizationService,
        private router: Router,
        private messageService: MessageService,
        private userService: UserService
    ) {}

    ngOnInit() {
        this.fetchDropdownValues();
        this.userId = sessionStorage.getItem('userId');
    }

    createOrg(createOrgForm: any) {
        if (this.checkboxClicked == true) {
            this.isTopValue = false;
        }
        console.log(this.userId, 'USERiD');
        this.submitted = true;
        console.log(createOrgForm);
        console.log(createOrgForm.value);
        let body: CreateOrgBody = {
            data: {
                parent: this.selectedParentId,
                createdBy: this.userId,
                name: createOrgForm.value.name,
                description: createOrgForm.value.description,
                display_name: createOrgForm.value.shortName,
                isTop: this.isTopValue,
                level: this.selectedLevel,
            },
        };
        if (!this.isTopValue) {
            body.data.root = this.selectedRoot;
        } else {
            delete body.data.root;
        }
        console.log(body, 'BODY');

        this.orgService.createOrganization(body).subscribe(
            (res) => {
                this.messageService.add({
                    severity: 'success',
                    summary: 'Successful',
                    detail: 'Created',
                    life: 3000,
                });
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

    onCheckboxChange(event: any) {
        this.checkboxClicked = true;
        this.displayDropdown = event.checked;
        if (!this.displayDropdown) {
            this.selectedValue = null; // Reset selectedValue when the checkbox is unchecked
        }
    }

    fetchDropdownValues() {
        this.orgService.getAllOrganizations().subscribe((res) => {
            this.dropdownValues = res.organisation.map(
                (item: { name: any; id: any; level: any; root: any }) => ({
                    label: item.name,
                    value: item.id,
                    level: item.level,
                    root: item.root,
                })
            );
        });
    }

    onDropdownChange(event: any) {
        const selectedDropdownValue = this.dropdownValues.find(
            (item) => item.value == this.selectedValue
        );
        if (selectedDropdownValue) {
            console.log('Selected Value:', selectedDropdownValue.value);
            this.selectedParentId = selectedDropdownValue.value;
            this.selectedLevel = selectedDropdownValue.level + 1;
            console.log(this.selectedLevel, 'level');
            this.selectedRoot = selectedDropdownValue.root;
            console.log(this.selectedRoot, 'root');
        }
    }
}
