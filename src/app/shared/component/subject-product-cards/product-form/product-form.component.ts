import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Iprod } from 'src/app/shared/models/product';
import { ProductService } from 'src/app/shared/service/product/product.service';
import { UuidService } from 'src/app/shared/service/uuid/uuid.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit {
  @ViewChild('productForm') productForm !: NgForm
  @Output() emitAddProd : EventEmitter<Iprod> = new EventEmitter<Iprod>()
  editId !: string 
  isInEditMode : boolean = false
  


  constructor(
    private _uuidService: UuidService,
    private _prodService: ProductService
  ) { }

  ngOnInit(): void {
    this._prodService.prodObs$
      .subscribe({
        next : data =>{
          this.editId = data.id
          this.isInEditMode = true
          this.productForm.form.patchValue(data)
        }
      })
  }

  onProdAdd() {
    let newObj: Iprod = { ...this.productForm.value, id: this._uuidService.uuid() }
    this.productForm.reset()

    this._prodService.onProdAdd(newObj)
      .subscribe({
        next: data => {
          console.log(data);
          this.emitAddProd.emit(data)
        },
        error: err => [
          console.log(err)
        ]
      })
  }

  onUpdate(){
    let UPDATED_PROD : Iprod = {...this.productForm.value, id : this.editId}
    this.productForm.reset()
    this.isInEditMode = false

    this._prodService.onUpdate(UPDATED_PROD)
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
