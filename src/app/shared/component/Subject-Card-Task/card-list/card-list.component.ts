import { Component, Input, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { CardServiceService } from 'src/app/shared/service/card-service/card-service.service';
import { Icard } from 'src/app/shared/models/card';
import { GetconfirmComponent } from '../../getconfirm/getconfirm.component';

@Component({
  selector: 'app-card-list',
  templateUrl: './card-list.component.html',
  styleUrls: ['./card-list.component.scss'],

})
export class CardListComponent implements OnInit {
  @Input('cardArr') cardArr !: Icard[]
  @Input() cardObj !: Icard
 

  constructor(
    private _cardService: CardServiceService,
    private _matdialog: MatDialog
  ) { }

  ngOnInit(): void {

  }

   trackById(index : number, std : Icard){
    return std.id
  }
  onRemove(id: number) {
    let matconfig = new MatDialogConfig()
    matconfig.disableClose = true
    matconfig.data = `Are you Sure You Want to remove that student with id ${id}`
    matconfig.width = '600px'
    let matDialogRef = this._matdialog.open(GetconfirmComponent, matconfig)

    matDialogRef.afterClosed().subscribe(flag => {
      if (flag) {
        this._cardService.onRemove(id)
          .subscribe({
            next: data => {
              console.log(data)
            },
            error: err => {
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
