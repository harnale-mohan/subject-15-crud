import { Component, OnInit } from '@angular/core';
import { Iblog } from 'src/app/shared/models/blog-cards';
import { BlogService } from 'src/app/shared/service/blog-service/blog.service';

@Component({
  selector: 'app-blog-dashboard',
  templateUrl: './blog-dashboard.component.html',
  styleUrls: ['./blog-dashboard.component.scss']
})
export class BlogDashboardComponent implements OnInit {
  blogArr !: Iblog[]

  constructor(
    private _blogService : BlogService
  ) { }

  ngOnInit(): void {
    this.fetchBlogs()
    this.onremove()
    this.onAdd()
    this.onUpdate()
  }

  onAdd(){
    this._blogService.newBlogObs$
      .subscribe({
        next : data =>{
          this.blogArr.push(data)
        }
      })
  }

  fetchBlogs(){
    this._blogService.fetchAllBlog()
      .subscribe({
        next: data =>{
          this.blogArr = data
        },error : err =>{
          console.log(err);
        }
      })
  }

  onremove(){
    this._blogService.deleteBlogObs$
      .subscribe({
        next : id =>{
          let getIndex = this.blogArr.findIndex(b => b.id == id)
          this.blogArr.splice(getIndex,1)
        },
        error : err =>{
          console.log(err);  
        }
      })
  }

  onUpdate(){
    this._blogService.updateBlogObs$
      .subscribe({
        next : data =>{
          let getIndex = this.blogArr.findIndex(b => b.id == data.id)
          this.blogArr[getIndex] = data
        }
      })
  }


}
