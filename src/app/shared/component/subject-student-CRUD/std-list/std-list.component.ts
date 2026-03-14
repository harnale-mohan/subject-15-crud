import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Istd } from 'src/app/shared/models/student';
import { StdService } from 'src/app/shared/service/student-service/std.service';
import { GetconfirmComponent } from '../../getconfirm/getconfirm.component';

@Component({
  selector: 'app-std-list',
  templateUrl: './std-list.component.html',
  styleUrls: ['./std-list.component.scss']
})
export class StdListComponent implements OnInit {
  stdArr !: Istd[]

  constructor(
    private _stdService : StdService,
    private _matDialog : MatDialog
  ) { }

  trackById(index : number, std : Istd){
    return std.id
  }

  ngOnInit(): void {
    this._stdService.fetchAllStd()
                                  .subscribe({
                                    next : std =>{
                                      this.stdArr = std
                                    },
                                    error : err =>{
                                      console.log(err);
                                    }
                                  })
  }

  onRemove(id : number){
    let matconfig = new MatDialogConfig()
    matconfig.disableClose = true
    matconfig.data = `Are You Sure You Want to Remove That Student with id ${id}`
    matconfig.width = '600px'
    let matDialogRef = this._matDialog.open(GetconfirmComponent,matconfig)

    matDialogRef.afterClosed().subscribe(flag =>{
      if(flag){
        this._stdService.onRemoveStd(id) 
          .subscribe({
            next : data =>{
              console.log(data);
            },
            error : err =>{
              console.log(err);
              
            }
          })
      }
    })
  }

  onEdit(std : Istd){
    this._stdService.onStdEdit(std)
  }

  

}
