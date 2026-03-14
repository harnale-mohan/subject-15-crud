import { Component, Input, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Istd } from 'src/app/shared/models/student';
import { StudentService2 } from 'src/app/shared/service/student-service-2/student.service';
import { GetconfirmComponent } from '../../getconfirm/getconfirm.component';

@Component({
  selector: 'app-student-list-2',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.scss']
})
export class StudentListComponent2 implements OnInit {
  @Input() stdArr !: Istd[]

  constructor(
    private _stdService: StudentService2,
    private _matDialog: MatDialog
  ) { }

  ngOnInit(): void {
  }

  trackById(index: number, std: Istd) {
    return std.id
  }

  onRemove(id: number) {
    let matConfig = new MatDialogConfig()
    matConfig.disableClose = true
    matConfig.data = `Are You Sure You Want To Remove That Student With id ${id}`
    matConfig.width = '600px'
    let matDialogRef = this._matDialog.open(GetconfirmComponent, matConfig)

    matDialogRef.afterClosed().subscribe
      (flag => {
        if (flag) {
          this._stdService.onDelete(id)
            .subscribe({
              next: data => {
                console.log(data);
                
              },
              error: err => {
                console.log(err);
              }
            })
        }
      })
  }

  onEdit(std :Istd){
    this._stdService.onEdit(std)
    .subscribe({
      next : data =>{
        console.log(data);
        this._stdService.editStd(data)
      },
      error : err =>{
        console.log(err);
        
      }
    })

  }
}