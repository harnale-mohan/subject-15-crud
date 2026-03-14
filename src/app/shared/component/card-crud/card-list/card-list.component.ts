import { Component, Input, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';

import { GetconfirmComponent } from '../../getconfirm/getconfirm.component';
import { Icard } from 'src/app/shared/models/card';
import { CardService2 } from 'src/app/shared/service/card-service -2/card.service';


@Component({
  selector: 'app-card-list-2',
  templateUrl: './card-list.component.html',
  styleUrls: ['./card-list.component.scss']
})
export class CardListComponent2 implements OnInit {
  @Input() cardArr !: Icard[]

  constructor(
    private _matDialog : MatDialog,
    private _cardService : CardService2
  ) { }

  ngOnInit(): void {
  }

  trackById(index : number, std : Icard){
    return std.id
  }

  onRemove(id : number){
    let MatConfig = new MatDialogConfig()
        MatConfig.disableClose = true
        MatConfig.data = `Are You Sure You Want to Remove That Tdo with id ${id}`
        MatConfig.width = '600px'
    
        let matDialogRef = this._matDialog.open(GetconfirmComponent, MatConfig)
    
        matDialogRef.afterClosed().subscribe(
          flag =>{
            if(flag){
              this._cardService.removeCard(id)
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
 onEdit(card : Icard){
    this._cardService.onStdEdit(card)
   
    
  }
}
