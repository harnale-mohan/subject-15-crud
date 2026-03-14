import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { Iblog } from '../../models/blog-cards';
import { map, Observable, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BlogService {
  BASE_URL : string = environment.BLOG_URL
  BLOG_URL : string =`${this.BASE_URL}/cards.json`

  constructor(
    private _http : HttpClient 
  ) { }
  private newObjSub$ : Subject<Iblog> = new Subject<Iblog>()
  newBlogObs$ : Observable<Iblog> = this.newObjSub$.asObservable()
  private deleteBlogSub$ : Subject<any> = new Subject<any>()
  deleteBlogObs$ : Observable<any> = this.deleteBlogSub$.asObservable()
  private editSub$ : Subject<Iblog> = new Subject<Iblog>()
  editObs$ : Observable<Iblog> = this.editSub$.asObservable()
  private updateSub$ : Subject<Iblog> = new Subject<Iblog>()
  updateBlogObs$ : Observable<Iblog> = this.updateSub$.asObservable()

  onDelete(id : string){
    this.deleteBlogSub$.next(id)
  }

  onNewAdd(blog : Iblog){
    this.newObjSub$.next(blog)
  }

  setEditBlog(blog : Iblog){
    this.editSub$.next(blog)
  }

  setUpdateBlog(blog : Iblog){
    this.updateSub$.next(blog)
  }
 
  fetchAllBlog() : Observable<any>{
   return  this._http.get<any>(this.BLOG_URL)
                                          .pipe(
                                            map(obj =>{
                                              let blogArr = []
                                              for(const key in obj){
                                                blogArr.push({...obj[key], id : key})
                                              }
                                              return blogArr
                                            })
                                          )
  }

  removeBlog(id : string) : Observable<any>{
    let REMOVE_URL = `${this.BASE_URL}/cards/${id}.json`

    return this._http.delete<any>(REMOVE_URL)
  }


  createBlog(blog : Iblog) : Observable<Iblog>{
    return this._http.post<Iblog>(this.BLOG_URL,blog)
  }

  updatelog(blog : Iblog) : Observable<Iblog>{
    return this._http.patch<Iblog>(this.BLOG_URL, blog)
  }
}
