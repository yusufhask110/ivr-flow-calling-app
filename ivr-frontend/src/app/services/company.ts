import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CompanyService {

  // ✅ Correct Backend URL
  private apiUrl = 'http://localhost:5000/api/Company';
  private apiUrl2 = 'http://localhost:5000/api/IVRFlow';

  constructor(private http: HttpClient) { }

  // Add Company
  addCompany(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/add`, data);
  }

  //  Get All Companies
  getAllCompanies(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/all`);
  }

  //  Search Company by Name
  searchCompany(name: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/search/${name}`);
  }

  //  Save IVR Flow (Single)
  saveIVRFlow(data: any) {
    return this.http.post(`${this.apiUrl2}/add`, data);
  }

  //  Get IVR Flow By Company
  getIVRFlowByCompany(companyId: number) {
    return this.http.get<any[]>(`${this.apiUrl2}/company/${companyId}`);
  }

  // Save All IVR Flows (delete old + insert new)
  saveIVRFlowList(flowList: any[]): Observable<any> {
    return this.http.post(`${this.apiUrl2}/saveAll`, flowList);
  }

  // Update Company
  updateCompany(id: number, data: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/update/${id}`, data);
  }

  //  Delete Company
  deleteCompany(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/delete/${id}`);
  }
}
