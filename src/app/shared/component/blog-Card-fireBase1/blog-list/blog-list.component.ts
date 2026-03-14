import { Component, Input, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Iblog } from 'src/app/shared/models/blog-cards';
import { BlogService } from 'src/app/shared/service/blog-service/blog.service';
import { GetconfirmComponent } from '../../getconfirm/getconfirm.component';

@Component({
  selector: 'app-blog-list',
  templateUrl: './blog-list.component.html',
  styleUrls: ['./blog-list.component.scss']
})
export class BlogListComponent implements OnInit {
  @Input() blog !: Iblog

  constructor(
    private _blogService: BlogService,
    private _matDialog: MatDialog
  ) { }

  ngOnInit(): void {

  }

  onRemove(id: string) {
    let matConfig = new MatDialogConfig()
    matConfig.data = `Are You Sure You Want To Remove That Blog With Id ${id}`
    matConfig.width = '600px'
    matConfig.disableClose = true

    let MatDialogRef = this._matDialog.open(GetconfirmComponent, matConfig)

    MatDialogRef.afterClosed().subscribe(
      flag => {
        if (flag) {
          this._blogService.removeBlog(id)
            .subscribe({
              next: data => {
                console.log(data);
                this._blogService.onDelete(id)
              },
              error: err => {
                console.log(err);
              }
            })
        }
      }
    )
  }

  onEdit(blog : Iblog){
    this._blogService.setEditBlog(blog)
  }

}
