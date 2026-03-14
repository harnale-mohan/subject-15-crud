import { Component, OnInit } from '@angular/core';
import { Icard } from 'src/app/shared/models/card';
import { CardServiceService } from 'src/app/shared/service/card-service/card-service.service';

@Component({
  selector: 'app-card-dashboard',
  templateUrl: './card-dashboard.component.html',
  styleUrls: ['./card-dashboard.component.scss']
})
export class CardDashboardComponent implements OnInit {
  cardArr !: Array<Icard>

  constructor(
    private _cardService : CardServiceService
  ) { }

  ngOnInit(): void {
    this.fetchAllData()
  }


  fetchAllData(){
    this._cardService.fetchAllCaard()
    .subscribe({
      next : data=>{
        console.log(data);
        this.cardArr = data
      },
      error : err =>{
        console.log(err);
        
      }
    })
  }

}
