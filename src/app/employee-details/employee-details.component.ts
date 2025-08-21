import { Component } from '@angular/core';
import { EmployeeService } from '../employee.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Employee } from '../employee';

@Component({
  selector: 'app-employee-details',
  templateUrl: './employee-details.component.html',
  styleUrls: ['./employee-details.component.css']
})
export class EmployeeDetailsComponent {
   
  employee:Employee=new Employee();
  id!:number;
  constructor(private eService:EmployeeService,private router:Router,private route:ActivatedRoute)
  {

  }
  ngOnInit()
  { 
    this.id=this.route.snapshot.params['id'];
    this.eService.getEmpById(this.id).subscribe(
      resp=>{
         this.employee=resp;
         console.log(this.employee);
      }
    );

  }

}
