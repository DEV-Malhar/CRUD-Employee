import { Component, inject } from '@angular/core';
import { IEmployee } from '../../interfaces/Employee';
import { Http } from '../../http';
import { HttpClient } from '@angular/common/http';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { Router, RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-employee-list',
  imports: [MatTableModule, MatButtonModule, RouterLink],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
})
export class EmployeeList {
  toastr = inject(ToastrService);
  router = inject(Router);
  employeeList: IEmployee[] = [];
  httpService = inject(Http);
  displayedColumns: string[] = ['id', 'name', 'email', 'position', 'age', 'salary', 'action'];
  constructor(private http: Http) {}
  ngOnInit() {
    this.httpService.getAllEmployee().subscribe((result) => {
      setTimeout(() => {
        this.employeeList = result;
        console.log(this.employeeList);
      });
    });
    //this.loadEmployees();
  }
  loadEmployees() {
    this.httpService.getAllEmployee().subscribe({
      next: (res) => {
        this.employeeList = res;
        console.log('Loaded employees:', res);
      },
      error: (err) => {
        console.error('API Error:', err);
      },
    });
  }

  editEmployee(id: number) {
    console.log('Edit employee with ID:', id);
    this.router.navigateByUrl('/employee/' + id);
  }

  deleteEmployee(id: number) {
    console.log('Delete employee with ID:', id);
    this.httpService.deleteEmployee(id).subscribe(() => {
      console.log('Employee deleted successfully.');
      this.employeeList = this.employeeList.filter((x) => x.id !== id);
      this.toastr.error('Employee deleted successfully ${id}');
    });
  }
}
