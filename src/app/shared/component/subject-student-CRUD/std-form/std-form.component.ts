import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Istd } from 'src/app/shared/models/student';
import { StdService } from 'src/app/shared/service/student-service/std.service';
import { UuidService } from 'src/app/shared/service/uuid/uuid.service';

@Component({
  selector: 'app-std-form',
  templateUrl: './std-form.component.html',
  styleUrls: ['./std-form.component.scss']
})
export class StdFormComponent implements OnInit {
  @ViewChild('stdForm') stdForm !: NgForm
  @Output() emitNewStd: EventEmitter<Istd> = new EventEmitter<Istd>()
  isInEditMode: boolean = false
  editId !: number

  constructor(
    private _uuidService: UuidService,
    private _stdService: StdService
  ) { }



  ngOnInit(): void {
    this.patchValue()
  }

  patchValue() {
    this._stdService._editStdSubObs$
      .subscribe({
        next: data => {
          this.stdForm.form.patchValue(data)
          this.editId = data.id
          this.isInEditMode = true
        },
        error: err => {
          console.log(err);
        }
      })
  }

  onStdAdd() {
    if (this.stdForm.valid) {
      let stdObj: Istd = { ...this.stdForm.value, id: this._uuidService.uuid() }
      this.stdForm.reset()

      this._stdService.onStdAdd(stdObj)
        .subscribe({
          next: std => {
            this.emitNewStd.emit(std)
          },
          error: err => {
            console.log(err);
          }
        })
    }
  }

  onUpdate(){
    let UPDATED_OBJ : Istd = {...this.stdForm.value, id : this.editId} 
    this.stdForm.reset()
    this._stdService.onStdUpdate(UPDATED_OBJ)
                                            .subscribe({
                                              next : data =>{
                                                console.log(data);

                                                this.isInEditMode = false
                                              },
                                              error : err =>{
                                                console.log(err);
                                                
                                              }
                                            })

  }

}




