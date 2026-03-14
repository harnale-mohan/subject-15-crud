import { Component, Input, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig, MatDialogRef } from '@angular/material/dialog';
import { Iprod } from 'src/app/shared/models/product';
import { ProductService2 } from 'src/app/shared/service/product-service-2/product.service';
import { GetconfirmComponent } from '../../getconfirm/getconfirm.component';

@Component({
  selector: 'app-product-list-2',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent2 implements OnInit {
  @Input() prodArr !: Iprod[]
  constructor(
    private _productService: ProductService2,
    private _matDialog: MatDialog
  ) { }

  ngOnInit(): void {
  }

  trackById(index: number, prod: Iprod) {
    return prod.id
  }

  onRemove(id: string) {
    let matConfig = new MatDialogConfig()
    matConfig.data = `Aru You Sure You Want To Remove The Product With Id ${id}`
    matConfig.width = '600px'
    matConfig.disableClose = true

    let matDialogRef = this._matDialog.open(GetconfirmComponent, matConfig)
    matDialogRef.afterClosed().subscribe(
      flag => {
        if (flag) {
          this._productService.removeObj(id)
            .subscribe({
              next: data => {
                console.log(data);
              },
              error: err => {
                console.log(err);
              }
            })
        }
      })
  }

  onEdit(prod : Iprod){
    this._productService.onProdEdit(prod)
      .subscribe({
        next  :data =>{
          console.log(data);
        },
        error : err =>{
          console.log(err);
          
        }
      })
  }

}
