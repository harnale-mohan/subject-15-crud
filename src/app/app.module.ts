import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MaterialModule } from './shared/material-module/material-module';
import { CardDashboardComponent } from './shared/component/Subject-Card-Task/card-dashboard/card-dashboard.component';
import { CardFormComponent } from './shared/component/Subject-Card-Task/card-form/card-form.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CardListComponent } from './shared/component/Subject-Card-Task/card-list/card-list.component';
import { ProductDashboardComponent } from './shared/component/subject-product-cards/product-dashboard/product-dashboard.component';
import { ProductFormComponent } from './shared/component/subject-product-cards/product-form/product-form.component';
import { ProductsListComponent } from './shared/component/subject-product-cards/products-list/products-list.component';
import { StdDashboardComponent } from './shared/component/subject-student-CRUD/std-dashboard/std-dashboard.component';
import { StdListComponent } from './shared/component/subject-student-CRUD/std-list/std-list.component';
import { StdFormComponent } from './shared/component/subject-student-CRUD/std-form/std-form.component';
import { TodoDashboardComponent } from './shared/component/subject-Todo-CRUD/todo-dashboard/todo-dashboard.component';
import { TodoFormComponent } from './shared/component/subject-Todo-CRUD/todo-form/todo-form.component';
import { TodoListComponent } from './shared/component/subject-Todo-CRUD/todo-list/todo-list.component';
import { CardDashboardComponent2 } from './shared/component/card-crud/card-dashboard/card-dashboard.component';
import { CardFormComponent2 } from './shared/component/card-crud/card-form/card-form.component';
import { CardListComponent2 } from './shared/component/card-crud/card-list/card-list.component';
import { ProductDashboardComponent2 } from './shared/component/product-card-crud/product-dashboard/product-dashboard.component';
import { ProductFormComponent2 } from './shared/component/product-card-crud/product-form/product-form.component';
import { ProductListComponent2 } from './shared/component/product-card-crud/product-list/product-list.component';
import { StudentDashboardComponent2 } from './shared/component/studeent-crud/student-dashboard/student-dashboard.component';
import { StudentFormComponent2 } from './shared/component/studeent-crud/student-form/student-form.component';
import { StudentListComponent2 } from './shared/component/studeent-crud/student-list/student-list.component';
import { TodoDashboardComponent2 } from './shared/component/Todo-crud/todo-dashboard/todo-dashboard.component';
import { TodoListComponent2 } from './shared/component/Todo-crud/todo-list/todo-list.component';
import { TodoFormComponent2 } from './shared/component/Todo-crud/todo-form/todo-form.component';
import { BlogDashboardComponent } from './shared/component/blog-Card-fireBase1/blog-dashboard/blog-dashboard.component';
import { BlogFormComponent } from './shared/component/blog-Card-fireBase1/blog-form/blog-form.component';
import { BlogListComponent } from './shared/component/blog-Card-fireBase1/blog-list/blog-list.component';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [
    AppComponent,
    CardDashboardComponent,
    CardFormComponent,
    CardListComponent,
    ProductDashboardComponent,
    ProductFormComponent,
    ProductsListComponent,
    StdDashboardComponent,
    StdListComponent,
    StdFormComponent,
    TodoDashboardComponent,
    TodoFormComponent,
    TodoListComponent,
    CardDashboardComponent2,
    CardFormComponent2,
    CardListComponent2,
    ProductDashboardComponent2,
    ProductFormComponent2,
    ProductListComponent2,
    StudentDashboardComponent2,
    StudentFormComponent2,
    StudentListComponent2,
    TodoListComponent2,
    TodoFormComponent2,
    TodoDashboardComponent2,
    BlogDashboardComponent,
    BlogFormComponent,
    BlogListComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MaterialModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
