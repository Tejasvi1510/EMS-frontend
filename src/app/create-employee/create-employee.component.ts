import { Component } from '@angular/core';
import { Employee } from '../employee';
import { EmployeeService } from '../employee.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-create-employee',
  templateUrl: './create-employee.component.html',
  styleUrls: ['./create-employee.component.css']
})
export class CreateEmployeeComponent {
  employee:Employee=new Employee();
   constructor(private eService:EmployeeService,private router:Router)
   {

   }
   ngOnInit()
   {
     
   }
   public onSubmit()
   {
     console.log(this.employee);
     this.addEmployee();
   }

   public addEmployee()
   {
     this.eService.addEmp(this.employee).subscribe(
        resp=>{
           console.log(resp);
           this.goToEmpList();
        },
        err=>{
          console.log(err);
        }
     );

   } 

    public goToEmpList()
    {
      this.router.navigate([`/employees`]);
    }
}
