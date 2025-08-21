import { Component } from '@angular/core';
import { EmployeeService } from '../employee.service';
import { Employee } from '../employee';
import { Router } from '@angular/router';

@Component({
  selector: 'app-employee-list',
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.css']
})
export class EmployeeListComponent {

   employees!:any;
   constructor(private eService:EmployeeService,private router:Router ){
    this.getEmployees();
   }

   public getEmployees()
   {
     this.eService.getAllEmp().subscribe(
       resp=>{
       this.employees = resp;
       }
     );
   }

  updateEmp(id:number)
  {
    this.router.navigate(['update-emp',id]);
  }
  viewEmp(id:number)
  {
    this.router.navigate(['emp-details',id]);
  }

  deleteEmp(id:number)
  { 
     if( confirm(`Do you really want to delete emp with id ${id}`))
     {
       this.eService.deleteEmp(id).subscribe(
         (resp)=>{console.log(resp);

          window.location.reload();
         }
         
       );
     }
  }



}
