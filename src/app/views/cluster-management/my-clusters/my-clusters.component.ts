import { Component } from '@angular/core';
import { TreeNode } from 'primeng/api';

@Component({
    selector: 'app-my-clusters',
    templateUrl: './my-clusters.component.html',
    styleUrls: ['./my-clusters.component.scss']
})
export class MyClustersComponent {
    data: TreeNode[] = [
        {
            expanded: true,
            type: 'person',
            styleClass: 'bg-indigo-500 text-white',
            data: {
                image: 'https://primefaces.org/cdn/primeng/images/demo/avatar/amyelsner.png',
                name: 'Tandur',
                title: 'Constituency'
            },
            children: [
                {
                    expanded: true,
                    type: 'person',
                    styleClass: 'bg-purple-500 text-white',
                    data: {
                        image: 'https://primefaces.org/cdn/primeng/images/demo/avatar/annafali.png',
                        name: 'Kotepally',
                        title: 'Mandal'
                    },
                    children: [
                        {
                            data : {
                                name : 'Kotegal',
                                title: 'Village'
                            },
                            type: 'person',
                            styleClass: 'bg-teal-500 text-white'
                        },
                        {
                            data : {
                                name : 'Chenaram',
                                title: 'Village'
                            },
                            type: 'person',
                            styleClass: 'bg-teal-500 text-white'
                        }
                    ]
                },
                {
                    expanded: true,
                    type: 'person',
                    styleClass: 'bg-teal-500 text-white',
                    data: {
                        image: 'https://primefaces.org/cdn/primeng/images/demo/avatar/stephenshaw.png',
                        name: 'Peddemul',
                        title: 'Mandal'
                    },
                    children: [
                        {
                            data : {
                                name : 'Peddegal',
                                title: 'Village'
                            },
                            type: 'person',
                            styleClass: 'bg-teal-500 text-white'
                        },
                        {
                            data : {
                                name : 'Ghanpur',
                                title: 'Village'
                            },
                            type: 'person',
                            styleClass: 'bg-teal-500 text-white'
                        }
                    ]
                },
                // {
                //     expanded: true,
                //     type: 'person',
                //     styleClass: 'bg-purple-500 text-white',
                //     data: {
                //         image: 'https://primefaces.org/cdn/primeng/images/demo/avatar/annafali.png',
                //         name: 'Anna Fali',
                //         title: 'CMO'
                //     },
                //     children: [
                //         {
                //             data : {
                //                 name : 'Sales',
                //             },
                //             type: 'person',
                //             styleClass: 'bg-teal-500 text-white'
                //         },
                //         {
                //             data : {
                //                 name : 'Marketing',
                //             },
                //             type: 'person',
                //             styleClass: 'bg-teal-500 text-white'
                //         }
                //     ]
                // },
                // {
                //     expanded: true,
                //     type: 'person',
                //     styleClass: 'bg-teal-500 text-white',
                //     data: {
                //         image: 'https://primefaces.org/cdn/primeng/images/demo/avatar/stephenshaw.png',
                //         name: 'Stephen Shaw',
                //         title: 'CTO'
                //     },
                //     children: [
                //         {
                //             data : {
                //                 name : 'Development',
                //             },
                //             type: 'person',
                //             styleClass: 'bg-teal-500 text-white'
                //         },
                //         {
                //             data : {
                //                 name : 'UI/UX Design',
                //             },
                //             type: 'person',
                //             styleClass: 'bg-teal-500 text-white'
                //         }
                //     ]
                // },
                // {
                //     expanded: true,
                //     type: 'person',
                //     styleClass: 'bg-purple-500 text-white',
                //     data: {
                //         image: 'https://primefaces.org/cdn/primeng/images/demo/avatar/annafali.png',
                //         name: 'Anna Fali',
                //         title: 'CMO'
                //     },
                //     children: [
                //         {
                //             data : {
                //                 name : 'Sales',
                //             },
                //             type: 'person',
                //             styleClass: 'bg-teal-500 text-white'
                //         },
                //         {
                //             data : {
                //                 name : 'Marketing',
                //             },
                //             type: 'person',
                //             styleClass: 'bg-teal-500 text-white'
                //         }
                //     ]
                // },
                // {
                //     expanded: true,
                //     type: 'person',
                //     styleClass: 'bg-teal-500 text-white',
                //     data: {
                //         image: 'https://primefaces.org/cdn/primeng/images/demo/avatar/stephenshaw.png',
                //         name: 'Stephen Shaw',
                //         title: 'CTO'
                //     },
                //     children: [
                //         {
                //             data : {
                //                 name : 'Development',
                //             },
                //             type: 'person',
                //             styleClass: 'bg-teal-500 text-white'
                //         },
                //         {
                //             data : {
                //                 name : 'UI/UX Design',
                //             },
                //             type: 'person',
                //             styleClass: 'bg-teal-500 text-white'
                //         }
                //     ]
                // },

            ]
        }
    ];
    selectedNode: TreeNode;
    isEditingStructure = false;

    nodeSelected(event: any) {
        console.log(event)
    }

    selectedDivNode(node: TreeNode) {
        this.selectedNode = undefined as unknown as TreeNode;
        this.selectedNode = node;

    }
}
