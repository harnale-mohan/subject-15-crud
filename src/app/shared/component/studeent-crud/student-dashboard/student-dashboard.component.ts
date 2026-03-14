import { Component, OnInit } from '@angular/core';
import { of } from 'rxjs';
import { Istd } from 'src/app/shared/models/student';
import { SnackBarService } from 'src/app/shared/service/snackBar/snack-bar.service';
import { StudentService2 } from 'src/app/shared/service/student-service-2/student.service';

@Component({
  selector: 'app-student-dashboard-2',
  templateUrl: './student-dashboard.component.html',
  styleUrls: ['./student-dashboard.component.scss']
})
export class StudentDashboardComponent2 implements OnInit {
  stdArr !: Istd[]

  constructor(
    private _stdService : StudentService2,
    private _snackBar : SnackBarService
  ) { }

  ngOnInit(): void {
    this.fetchAllStd()
  }

  fetchAllStd(){
    this._stdService.fetchStd()
      .subscribe({
        next : data =>{
          this.stdArr = data
        },
        error : err =>{
          console.log(err);
        }
      })
  }

  onNewAdd(std : Istd){
    this.stdArr.push(std)
    this._snackBar.openSnackBar(`The New Student With Id ${std.id} is Created Successfully.`)
  }

  onStdUpate(){
    this._stdService.editStd
    
  }

  
}
