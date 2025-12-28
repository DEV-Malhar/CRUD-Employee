import { Component, inject } from '@angular/core';
import { MatInputModule } from '@angular/material/input';
import {
  FormBuilder,
  FormControl,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { Http } from '../../http';
import { IEmployee } from '../../interfaces/Employee';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-employee-form',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    ReactiveFormsModule,
  ],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.css',
})
export class EmployeeForm {
  toastr: ToastrService = inject(ToastrService);
  formBuilder = inject(FormBuilder);
  httpService = inject(Http);
  router = inject(Router);
  route = inject(ActivatedRoute); // To access route parameters
  emplyeeForm = this.formBuilder.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    position: ['', Validators.required],
    age: ['', [Validators.required, Validators.min(18), Validators.max(65)]],
    salary: ['', [Validators.required, Validators.min(0)]],
  });
  employeeId!: number;
  isEdit = false;
  ngOnInit() {
    this.employeeId = this.route.snapshot.params['id'];
    if (this.employeeId) {
      this.isEdit = true;
      this.httpService.getEmployee(this.employeeId).subscribe((result) => {
        console.log('Employee data to edit:', result);
        this.emplyeeForm.patchValue({
          name: result.name,
          email: result.email,
          position: result.position,
          age: result.age.toString(), // convert number → string
          salary: result.salary.toString(), // convert number → string
        });
      });
    }
  }

  saveEmployee() {
    console.log(this.emplyeeForm.value);
    const employee: IEmployee = {
      name: this.emplyeeForm.get('name')?.value ?? '',
      email: this.emplyeeForm.get('email')?.value ?? '',
      position: this.emplyeeForm.get('position')?.value ?? '',
      age: Number(this.emplyeeForm.get('age')?.value ?? 0),
      salary: Number(this.emplyeeForm.get('salary')?.value ?? 0),
    };
    if (this.isEdit==true) 
      {this.httpService.updateEmployee(this.employeeId,employee).subscribe(() => {
      console.log('Employee updated successfully');
      this.toastr.success('Employee updated successfully');
      this.router.navigate(['/employee_list']);
    });}
    else {
      this.httpService.createEmployee(employee).subscribe(() => {
      console.log('Employee created successfully');
      this.toastr.success('Employee created successfully');
      this.router.navigate(['/employee_list']);
    });
    }
  }
}
