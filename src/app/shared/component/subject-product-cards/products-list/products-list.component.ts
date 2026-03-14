import { Component, Input, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Subscriber } from 'rxjs';
import { Iprod } from 'src/app/shared/models/product';
import { ProductService } from 'src/app/shared/service/product/product.service';
import { GetconfirmComponent } from '../../getconfirm/getconfirm.component';


@Component({
  selector: 'app-products-list',
  templateUrl: './products-list.component.html',
  styleUrls: ['./products-list.component.scss']
})
export class ProductsListComponent implements OnInit {
  @Input() prodArr !: Iprod[] 

  constructor(
    private _prodService: ProductService,
    private _matDialog: MatDialog
  ) { }

  trackById(index : number, prod : Iprod){
    return prod.id
  }

  ngOnInit(): void {
  }

  onRemove(id: string) {
    let matConfig = new MatDialogConfig()
    matConfig.disableClose = false
    matConfig.width = '600px'
    matConfig.data = `Are you Sure You Want to Delete Card With id ${id}`

    let MatDialogRef = this._matDialog.open(GetconfirmComponent, matConfig)

    MatDialogRef.afterClosed().subscribe(
      (flag => {
        if (flag) {
          this._prodService.onRemove(id)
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
    )
  }

  onEdit(prod : Iprod){
    this._prodService.onProdEdit(prod)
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

