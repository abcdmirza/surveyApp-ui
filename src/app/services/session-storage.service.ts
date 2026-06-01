import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SessionStorageService {

    private ls = window.sessionStorage;

    constructor() {}

    public setItem(key: string, value: any) {
      value = JSON.stringify(value);
      this.ls.setItem(key, value);
      return true;
    }

    public getItem(key: string) {
      const value = this.ls.getItem(key);
      if(value==null){
        return value;
      }else{
        try {
          return JSON.parse(value);
        } catch (e) {
          return null;
        }
      }
    }

    public clear() {
      this.ls.clear();
    }

  }


