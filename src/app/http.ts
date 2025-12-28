import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { IEmployee } from './interfaces/Employee';

@Injectable({
  providedIn: 'root',
})
export class Http {
  apiUrl = 'https://localhost:7107/';
  http = inject(HttpClient);
  constructor() {}

  getAllEmployee() {
    return this.http.get<IEmployee[]>(this.apiUrl + 'api/Employee');
  }
  createEmployee(employee: IEmployee) {
    return this.http.post<IEmployee>(this.apiUrl + 'api/Employee/add', employee);
  }
  getEmployee(employeeId: number) {
    return this.http.get<IEmployee>(this.apiUrl + 'api/Employee/' + employeeId);
  }
  updateEmployee(employeeId: number, employee: IEmployee) {
    return this.http.put<IEmployee>(this.apiUrl + 'api/Employee/' + employeeId, employee);
  }
  deleteEmployee(employeeId: number) {
    return this.http.delete(this.apiUrl + 'api/Employee/' + employeeId);
  }
}
