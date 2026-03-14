import { Component, OnInit } from '@angular/core';
import { Iprod } from 'src/app/shared/models/product';
import { ProductService2 } from 'src/app/shared/service/product-service-2/product.service';

@Component({
  selector: 'app-product-dashboard-2',
  templateUrl: './product-dashboard.component.html',
  styleUrls: ['./product-dashboard.component.scss']
})
export class ProductDashboardComponent2 implements OnInit {
  prodArr !: Iprod[]

  constructor(
    private _prductService : ProductService2
  ) { }

  ngOnInit(): void {
    this.fetchCards()
  }

  fetchCards(){
    this._prductService.fetchAllProducts()
      .subscribe({
        next : data =>{
          this.prodArr = data
        },
        error : err =>{
          console.log(err);
          
        }
      })
  }

  onNewAdd(prod : Iprod){
    this.prodArr.push(prod)
  }

}
