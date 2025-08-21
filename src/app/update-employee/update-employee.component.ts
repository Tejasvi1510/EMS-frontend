import { Component } from '@angular/core';
import { Employee } from '../employee';
import { EmployeeService } from '../employee.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-update-employee',
  templateUrl: './update-employee.component.html',
  styleUrls: ['./update-employee.component.css']
})
export class UpdateEmployeeComponent {

  employee:Employee=new Employee();
  id!:number;
  
  constructor(private eService:EmployeeService,private router:Router,private route:ActivatedRoute)
  { }
  
  ngOnInit()
  {
    this.id=this.route.snapshot.params['id'];
    this.eService.getEmpById(this.id).subscribe(
      (resp)=>{
        console.log(resp);
        this.employee=resp;
      },
      (err)=>{
        console.log(err);
      }
    );
  }

  updateEmp()
  {
    this.eService.updateEmp(this.id,this.employee).subscribe(
      (resp)=>{
         console.log(resp);
         this.goToEmpList();
      },
      (err)=>{
        console.log(err);
      }
    );
  }
  public goToEmpList()
  {
    this.router.navigate(['/employees']);
  }

}
