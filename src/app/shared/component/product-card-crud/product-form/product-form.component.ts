import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Iprod } from 'src/app/shared/models/product';
import { ProductService2 } from 'src/app/shared/service/product-service-2/product.service';
import { UuidService } from 'src/app/shared/service/uuid/uuid.service';

@Component({
  selector: 'app-product-form-2',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent2 implements OnInit {
  @ViewChild('productForm') productForm !: NgForm
  @Output() emitNewProd : EventEmitter<Iprod> = new EventEmitter<Iprod>()
  isInEditMode : boolean = false
  editId !: string

  constructor(
    private _productService : ProductService2,
    private _uuid : UuidService
  ) { }

  ngOnInit(): void {
    this.patchValue()
  }

  onAdd(){
    let newObj =  {...this.productForm.value, id : this._uuid.uuid()}
    this.productForm.reset()

    this._productService.onProdAdd(newObj)
      .subscribe({
        next : data =>{
          console.log(data);
          this.emitNewProd.emit(data)
        },
        error : err =>{
          console.log(err);
          
        }
      })
  }

  patchValue(){
    this._productService.editProdObs$
      .subscribe({
        next : data =>{
          this.editId = data.id
          this.isInEditMode = true
          this.productForm.form.patchValue(data)
        }
      })
  }

  onUpdate(){
    let UPDATED_OBJ = {...this.productForm.value, id : this.editId}
    this.productForm.reset()
    this.isInEditMode = false

    this._productService.onUpdate(UPDATED_OBJ)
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
