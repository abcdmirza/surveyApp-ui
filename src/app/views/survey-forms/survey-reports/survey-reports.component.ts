import { Component, OnInit } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
    selector: 'app-survey-reports',
    templateUrl: './survey-reports.component.html',
    styleUrls: ['./survey-reports.component.scss']
})
export class SurveyReportsComponent implements OnInit {
    safeUrl: any;

    constructor(private sanitizer: DomSanitizer) {

    }

    ngOnInit(): void {
        this.updateVideoUrl();
    }


    updateVideoUrl() {
        // Appending an ID to a YouTube URL is safe.
        // Always make sure to construct SafeValue objects as
        // close as possible to the input data so
        // that it's easier to check if the value is safe.
        let dangerousUrl = 'https://mp-survey-dev-mb.intellihub.ai/public/dashboard/615f25f4-32d3-4d1f-9d10-17cf4c3d8a8e';
        this.safeUrl =
            this.sanitizer.bypassSecurityTrustResourceUrl(dangerousUrl);
    }
}
