import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Icard } from 'src/app/shared/models/card';
import { CardService2 } from 'src/app/shared/service/card-service -2/card.service';
import { SnackBarService } from 'src/app/shared/service/snackBar/snack-bar.service';
import { UuidService } from 'src/app/shared/service/uuid/uuid.service';

@Component({
  selector: 'app-card-form-2',
  templateUrl: './card-form.component.html',
  styleUrls: ['./card-form.component.scss']
})
export class CardFormComponent2 implements OnInit {
  @ViewChild('cardForm') cardForm !: NgForm
  @Output() emitCard : EventEmitter<Icard> = new EventEmitter<Icard>()
  isInEditMode : boolean = false
  editId !: number

  constructor(
    private _uuid : UuidService,
    private _cardService : CardService2,
    private _snackBar : SnackBarService
  ) { }

  ngOnInit(): void {
    this.patchValue()
  }

  patchValue(){
    this._cardService.editCardObs$
      .subscribe({
        next : data=>{
          this.cardForm.form.patchValue(data)
          this.editId = data.id
          this.isInEditMode = true
        }
      })
  }

  onCardAdd(){
    let newObj = {...this.cardForm.value, id : this._uuid.uuid()}
    this._cardService.addCard(newObj)
    this.cardForm.reset()
    this.emitCard.emit(newObj)
    this._snackBar.openSnackBar(`The New Student With id ${newObj.id} is Created Successfully.`)
  }

  onUpdate(){
    let UPDATED_OBJ = {...this.cardForm.value, id : this.editId}
    this.isInEditMode = false
    this.cardForm.reset()

    this._cardService.onUpdate(UPDATED_OBJ)
      .subscribe({
        next : data =>{
          console.log(data);
          this._snackBar.openSnackBar(`The Student With id ${data.id} is Updated Successfully.`)

        },
        error : err =>{
          console.log(err);
        }
      })
  }

}
