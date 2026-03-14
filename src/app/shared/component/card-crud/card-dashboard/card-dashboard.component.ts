import { Component, OnInit } from '@angular/core';
import { Icard } from 'src/app/shared/models/card';
import { CardService2 } from 'src/app/shared/service/card-service -2/card.service';
import { SnackBarService } from 'src/app/shared/service/snackBar/snack-bar.service';

@Component({
  selector: 'app-card-dashboard-2',
  templateUrl: './card-dashboard.component.html',
  styleUrls: ['./card-dashboard.component.scss']
})
export class CardDashboardComponent2 implements OnInit {
  cardArr !: Icard[]

  constructor(
    private _cardService : CardService2,
    private _snackBar : SnackBarService
  ) { }

  ngOnInit(): void {
  this.fetchAll()
  }

  fetchAll(){
    this._cardService.fetchAllCards()
    .subscribe({
      next : data =>{
        this.cardArr = data
      },
      error : err =>{
        console.log(err);
        
      }
    })  
  }

onAdd(card : Icard){
  this.cardArr.push(card)
  this._snackBar.openSnackBar(`The New CArd with id ${card.id} is Created Successfully.`)
}
}
