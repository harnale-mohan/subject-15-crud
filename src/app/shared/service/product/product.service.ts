import { Injectable } from '@angular/core';
import { of } from 'rxjs/internal/observable/of';
import { SnackBarService } from '../snackBar/snack-bar.service';
import { Observable, Subject } from 'rxjs';
import { Iprod } from '../../models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  products  : Iprod[] = [
  {
    title: 'Wireless Headphones',
    id : '1',
    content: 'High-quality wireless headphones with noise cancellation and long battery life.',
    imgUrl: 'https://picsum.photos/id/180/400/250'
  },
  {
    title: 'Smart Watch',
    id : '2',
    content: 'Stylish smart watch with heart-rate monitoring and fitness tracking.',
    imgUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30'
  },
  {
    title: 'Laptop',
    id : '3',
    content: 'Powerful laptop suitable for programming, gaming, and daily work.',
    imgUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8'
  },
  {
    title: 'Bluetooth Speaker',
    id : '4',
    content: 'Portable Bluetooth speaker with deep bass and clear sound.',
    imgUrl: 'https://picsum.photos/id/1080/400/250'
  }
];


  constructor(
    private _snackBar : SnackBarService
  ) { }

  private _prodSub$ : Subject<Iprod> = new Subject<Iprod>()
  prodObs$ : Observable<Iprod> = this._prodSub$

  onProdEdit(prod : Iprod){
    this._prodSub$.next(prod)

    return of(prod)
  }

  fetchAllProd(){
    return of(this.products)
  }

  onProdAdd(prod : Iprod){
    this._snackBar.openSnackBar(`The New Product With Id ${prod.id} is Created Successfully.`)
    
    return of(prod)
  }

  onRemove(id : string){
    let getIndex = this.products.findIndex(p => p.id == id)
    let product  = this.products.splice(getIndex,1)
    this._snackBar.openSnackBar(`The Product With Id ${id} is Removed Successfully.`)

    return of(product)
  }

  onUpdate(prod : Iprod){
    let getIndex = this.products.findIndex(p => p.id == prod.id)
    this.products[getIndex] = prod
    this._snackBar.openSnackBar(`The Product With Id ${prod.id} is Updated Successfully.`)

    return of(prod)
  }
}


