import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { observableToBeFn } from 'rxjs/internal/testing/TestScheduler';

@Injectable({
  providedIn: 'root'
})
export class CompanyService {
  private apiUrl = 'https://localhost:7160/api/Company'; 
  private apiUrl2 ="https://localhost:7160/api/IVRFlow";

  constructor(private http: HttpClient) {}

  addCompany(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/add`, data);
  }

  getAllCompanies(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/all`);
  }

  searchCompany(name: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/search/${name}`);
  }

  saveIVRFlow(data: any) {
    return this.http.post(`${this.apiUrl2}/add`,data);
}



getIVRFlowByCompany(companyId: number) {
  return this.http.get<any[]>(`https://localhost:7160/api/IVRFlow/company/${companyId}`);
}


  // ✅ Save all controls (delete old + insert new)
saveIVRFlowList(flowList: any[]): Observable<any> {
  return this.http.post(`https://localhost:7160/api/IVRFlow/saveAll`, flowList);  
}

updateCompany(id: number, data: any): Observable<any> {
  return this.http.put(`${this.apiUrl}/update/${id}`, data);
}

deleteCompany(id: number): Observable<any> {
  return this.http.delete(`${this.apiUrl}/delete/${id}`);
}







}



