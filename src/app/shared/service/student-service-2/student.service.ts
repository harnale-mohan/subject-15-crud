import { Injectable } from '@angular/core';
import { Istd } from '../../models/student';
import { Observable, of, Subject } from 'rxjs';
import { SnackBarService } from '../snackBar/snack-bar.service';

@Injectable({
  providedIn: 'root'
})
export class StudentService2 {
  
  students: Istd[] = [
    {
      id: 1,
      fName: 'Mohan',
      lName: 'Sharma',
      email: 'mohan.sharma@gmail.com',
      contact: '9876543210'
    },
    {
      id: 2,
      fName: 'Rohan',
      lName: 'Patil',
      email: 'rohan.patil@gmail.com',
      contact: '9123456780'
    },
    {
      id: 3,
      fName: 'Sohan',
      lName: 'Verma',
      email: 'sohan.verma@gmail.com',
      contact: '9988776655'
    },
    {
      id: 4,
      fName: 'Amit',
      lName: 'Kumar',
      email: 'amit.kumar@gmail.com',
      contact: '9012345678'
    }
  ];
  constructor(
    private _snackBar : SnackBarService
  ) { }

  private _editStdSub$ : Subject<Istd> = new Subject<Istd>()
  editStdObs$ : Observable<Istd> = this._editStdSub$.asObservable()


  fetchStd(){
    return of(this.students)
  }

  editStd(std :Istd){
    this._editStdSub$.next(std)
  }

  onDelete(id : number){
    let getIndex = this.students.findIndex(s => s.id == id)
    let removeArr = this.students.splice(getIndex,1)
     this._snackBar.openSnackBar(`The Student With Id ${id} is Removed Successfully.`)

    return of(removeArr[0])
  }

  onEdit(std : Istd){
    return of(std)
  }

  onUpdate(std : Istd){
    let getIndex = this.students.findIndex(s => s.id == std.id)
    this.students[getIndex] = std
    this._snackBar.openSnackBar(`The Student With Id ${std.id} is Updated Successfully.`)
    
    return of(std)
  }
}
