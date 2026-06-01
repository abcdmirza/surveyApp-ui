import { Injectable } from '@angular/core';
// import { CryptoJsService } from './crypto-js.service';

@Injectable({
  providedIn: 'root'
})
export class CryptoSessionStorageService {

  // constructor(private cryptoService: CryptoJsService) { }

  setItem(key: string, value:any){
    // sessionStorage.setItem(this.cryptoService.Encrypt(key), this.cryptoService.Encrypt(JSON.stringify(value)));
  }

  getItem(key: string){
    // let value = sessionStorage.getItem(this.cryptoService.Encrypt(key));
    // if(value){
    //   return JSON.parse(this.cryptoService.DecryptData(value));
    // }else{
    //   return null;
    // }

  }

}
