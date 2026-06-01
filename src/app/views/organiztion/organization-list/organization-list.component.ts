import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { OrganizationService } from 'src/app/services/organization.service';
import { TreeNode } from 'primeng/api';

interface Column {
    field: string;
    header: string;
}
@Component({
  selector: 'app-organization-list',
  templateUrl: './organization-list.component.html',
  styleUrls: ['./organization-list.component.scss']
})
export class OrganizationListComponent {

    organizationList!: TreeNode[];

    cols!: Column[];





selectedOrg: any[];
    showCreateFormDialog: boolean;

constructor(private router: Router, private orgService:OrganizationService ) {

}


ngOnInit(): void {
    this.orgService.getOrganizationsList().subscribe(
      (response: any) => {
        const organizationData = response.final_orgs;
        this.organizationList = this.transformOrganizationData(organizationData);
      },
      (error) => {
        console.error(error);
      }
    );

    this.cols = [
      { field: 'name', header: 'Name' },
      { field: 'display_name', header: 'Short Name' },
      { field: 'description', header: 'Description' }
    ];
  }

  transformOrganizationData(organizationData: any[]): TreeNode<any>[] {
    return organizationData.map((org: any) => ({
      data: org,
      children: this.transformSubOrganizations(org.children)
    }));
  }

  transformSubOrganizations(subOrgs: any[]): TreeNode<any>[] {
    return (subOrgs || []).map((sub: any) => ({
      data: sub,
      children: this.transformSubSubOrganizations(sub.children)
    }));
  }

  transformSubSubOrganizations(subSubOrgs: any[]): TreeNode<any>[] {
    return (subSubOrgs || []).map((subSub: any) => ({
      data: subSub,
      children: []
    }));
  }

createOrg(){
    this.router.navigateByUrl('/organization/create');
}

}
