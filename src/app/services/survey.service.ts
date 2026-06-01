import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BaseService } from './base.service';
import { TokenService } from './token.service';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class SurveyService extends BaseService {

  constructor(private http: HttpClient, tokenService: TokenService) {
    super(tokenService);
  }

  getSurveyList(): Observable<any> {
    return this.http.get<any>(`${environment.apiURL}v1/surveys`, { headers: this.buildHeaders() })
  }

  publishNewSurvey(reqBody:any): Observable<any> {
    return this.http.post<any>(`${environment.apiURL}v1/surveys`, reqBody, { headers: this.buildHeaders() })
  }

  getSurveyById(id:any): Observable<any> {
    return this.http.get<any>(`${environment.apiURL}v1/surveys/${id}`)
  }


  updateSurvey(reqBody:any,id:any): Observable<any> {
    return this.http.put<any>(`${environment.apiURL}v1/surveys/${id}`, reqBody, { headers: this.buildHeaders() })
  }

  submitSurveyResponse(id:any,reqBody:any): Observable<any> {
    return this.http.post<any>(`${environment.apiURL}v1/surveys/submit/${id}`, reqBody, { headers: this.buildHeaders() })
  }

  getMetricsForSurveyId(id:any): Observable<any> {
    return this.http.get<any>(`${environment.apiURL}v1/surveys/metrics/${id}`, { headers: this.buildHeaders() })
  }
  getresponseMapList(id:any): Observable<any> {
    return this.http.get<any>(`${environment.apiURL}v1/responses/survey/${id}`, { headers: this.buildHeaders() })
  }
  getAgentMapList(id:any): Observable<any> {
    return this.http.get<any>(`${environment.apiURL}v1/userTracker/survey/${id}`, { headers: this.buildHeaders() })
  }
  getAgentfullList(reqBody:any): Observable<any> {
    return this.http.post<any>(`${environment.apiURL}v1/userTracker/filter`, reqBody, { headers: this.buildHeaders() })
  }

  addAgentsToSurvey(reqBody:any,id:any){
    return this.http.put<any>(`${environment.apiURL}v1/surveys/${id}/add-agent`, reqBody, { headers: this.buildHeaders() })
  }

  removeAgentsFromSurvey(reqBody:any,id:any){
    return this.http.put<any>(`${environment.apiURL}v1/surveys/${id}/remove-agent`, reqBody, { headers: this.buildHeaders() })
  }
  getLiveSurveyTracker(): Observable<any> {
    return this.http.get<any>(`${environment.apiURL}v1/organisations/liveMetrics`, { headers: this.buildHeaders() })
  }



}
