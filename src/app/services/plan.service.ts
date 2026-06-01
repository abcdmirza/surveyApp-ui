import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs';
import { environment } from '../../environments/environment';
import { BaseService } from './base.service';
import { TokenService } from './token.service';

@Injectable({
  providedIn: 'root'
})
export class PlanService extends BaseService {

  constructor(private _http: HttpClient, tokenService: TokenService) { super(tokenService); }

  getAllPlans() {
    return this._http
      .get<any>(`${environment.apiURL}v1/plans`, { headers: this.buildHeaders() })
      .pipe(
        map(data => {
          return data;
        })
      );
  }

  buyPlan(reqbody:any) {
    return this._http
      .post<any>(`${environment.apiURL}v1/plans/buy`, reqbody,{ headers: this.buildHeaders() })
      .pipe(
        map(data => {
          return data;
        })
      );
  }

}
