import { Component, OnInit } from '@angular/core';
import { Istd } from 'src/app/shared/models/student';
import { SnackBarService } from 'src/app/shared/service/snackBar/snack-bar.service';
import { StdService } from 'src/app/shared/service/student-service/std.service';

@Component({
  selector: 'app-std-dashboard',
  templateUrl: './std-dashboard.component.html',
  styleUrls: ['./std-dashboard.component.scss']
})
export class StdDashboardComponent implements OnInit {
  stdArr !: Istd[]

  constructor(
    private _stdService : StdService,
    private _snackBar : SnackBarService
  ) { }

  ngOnInit(): void {
    this._stdService.fetchAllStd()
                                  .subscribe({
                                    next : data =>{
                                      this.stdArr = data
                                    },
                                    error : err =>{
                                      console.log(err);
                                      
                                    }
                                  })
  }

  onAddStd(std : Istd){
    this.stdArr.push(std)
    this._snackBar.openSnackBar(`The Student With id ${std.id} is Created successfully.`)
  }

}
