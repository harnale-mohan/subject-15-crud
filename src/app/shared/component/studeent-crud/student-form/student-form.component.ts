import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Istd } from 'src/app/shared/models/student';
import { StudentService2 } from 'src/app/shared/service/student-service-2/student.service';
import { UuidService } from 'src/app/shared/service/uuid/uuid.service';

@Component({
  selector: 'app-student-form-2',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent2 implements OnInit {
  @ViewChild('stdForm') stdForm !: NgForm
  @Output() emitAddStd : EventEmitter<Istd> = new EventEmitter<Istd>()
  isInEditMode : boolean = false
  editId !: number

  constructor(
    private _uuid : UuidService,
    private _stdService : StudentService2
  ) { }

  ngOnInit(): void {
    this.onPatch()
  }

  onPatch(){
    this._stdService.editStdObs$
      .subscribe({
        next : data =>{
          this.isInEditMode = true
          this.editId = data.id
          this.stdForm.form.patchValue(data)
        }
      })
  }

  onUpdate(){
    let UPDATED_STD = {...this.stdForm.value, id : this.editId}
    this.stdForm.reset()
    this.isInEditMode = false
    this._stdService.onUpdate(UPDATED_STD)
    .subscribe({
      next : data =>{
        console.log(data);  
      },
      error : err =>{
        console.log(err);
        
      }
    })
  }

  onAdd(){
    if(this.stdForm.valid){
    let newObj = {...this.stdForm.value, id : this._uuid.uuid()}
    this.emitAddStd.emit(newObj)
    this.stdForm.reset()
    }
  }

}
