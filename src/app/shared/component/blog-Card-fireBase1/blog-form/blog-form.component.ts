import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { BlogService } from 'src/app/shared/service/blog-service/blog.service';

@Component({
  selector: 'app-blog-form',
  templateUrl: './blog-form.component.html',
  styleUrls: ['./blog-form.component.scss']
})
export class BlogFormComponent implements OnInit {
  isInEditMode : boolean = false
  @ViewChild('cardForm') cardForm !: NgForm
  editId !: string

  constructor(
    private _blogService : BlogService
  ) { }

  ngOnInit(): void {
    this.patchValue()
  }

  onCardAdd(){
    let newObj = this.cardForm.value

    this._blogService.createBlog(newObj)
      .subscribe({
        next : data =>{
          console.log(data); 
          this.cardForm.reset()
          this._blogService.onNewAdd({...newObj, id : data.id})      
        },
        error : err =>{
          console.log(err);
        }
      })
  }


   patchValue(){
    this._blogService.editObs$
      .subscribe({
        next : data =>{
          this.cardForm.form.patchValue(data)
          this.isInEditMode = true
          this.editId = data.id
        }
      })
   }

   onUpdate(){
    let UPDATED_OBJ = {...this.cardForm.value , id : this.editId}
      this.isInEditMode = false
      this.cardForm.reset()


  this._blogService.updatelog(UPDATED_OBJ)
    .subscribe({
      next : data =>{
        console.log(data);
        this._blogService.setUpdateBlog(data)
      },
      error : err =>{
        console.log(err);      
      }
    })        
   }
}
