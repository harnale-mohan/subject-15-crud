import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Icard } from 'src/app/shared/models/card';

import { CardServiceService } from 'src/app/shared/service/card-service/card-service.service';
import { UuidService } from 'src/app/shared/service/uuid/uuid.service';

@Component({
  selector: 'app-card-form',
  templateUrl: './card-form.component.html',
  styleUrls: ['./card-form.component.scss']
})
export class CardFormComponent implements OnInit {
  @ViewChild('cardForm') cardForm !: NgForm
   isInEditMode : boolean = false
   editId !: number

  constructor(
    private _cardService : CardServiceService,
    private _uuidService : UuidService
  ) { }

  ngOnInit(): void {
    this.patchValue()
  }

  patchValue(){
    this._cardService.editStdObs$
      .subscribe({
        next : data =>{
          this.cardForm.form.patchValue(data)
          this.isInEditMode = true
          this.editId = data.id
        },
        error : err =>{
          console.log(err);
          
        }
      })
  }

  onCardAdd(){
    let newCard : Icard = {...this.cardForm.value, id : this._uuidService.uuid()}
    this.cardForm.reset()
    this._cardService.onCardAdd(newCard)
      .subscribe({
        next : data =>{
          console.log(data)
        },
        error : err =>{
          console.log(err);
          
        }
      })
  }

  onUpdate(){
    let UPDATED_CARD : Icard = {...this.cardForm.value, id : this.editId}
    this.isInEditMode = false
     this.cardForm.reset()

    this._cardService.onUpdate(UPDATED_CARD)
      .subscribe({
        next : data =>{
          console.log(data);
        },
        error : err =>{
          console.log(err);
          
        }
      })

  }

}
