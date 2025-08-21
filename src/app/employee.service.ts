import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Employee } from './employee';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  private baseUrl='http://localhost:8080/api/v1/employees';
  constructor(private http:HttpClient) { }

  public getAllEmp()
  {
    return this.http.get(this.baseUrl);
  }
  public addEmp(emp:Employee):Observable<Object>
  {
    return this.http.post(this.baseUrl,emp);
  }
  public getEmpById(id:number):Observable<Employee>
  {
    return this.http.get<Employee>(`${this.baseUrl}/${id}`);
  }
  public updateEmp(id:number,emp:Employee):Observable<Employee>
  {
    return this.http.put<Employee>(`${this.baseUrl}/${id}`,emp);
  }
  public deleteEmp(id:number):Observable<any>
  {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}
