import { Component, OnInit } from '@angular/core';
import { Iprod } from 'src/app/shared/models/product';
import { ProductService } from 'src/app/shared/service/product/product.service';

@Component({
  selector: 'app-product-dashboard',
  templateUrl: './product-dashboard.component.html',
  styleUrls: ['./product-dashboard.component.scss']
})
export class ProductDashboardComponent implements OnInit {
  prodArr !: Iprod[]

  constructor(
    private _prodService : ProductService
  ) { }

  ngOnInit(): void {
    this._prodService.fetchAllProd()
      .subscribe({
        next: data => {
          this.prodArr = data
        },
        error: err => {
          console.log(err);
        }
      })
  }

  onProdAdd(prod : Iprod){
    this.prodArr.push(prod)
  }

}
