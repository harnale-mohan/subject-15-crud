import { Injectable } from '@angular/core';
import { of } from 'rxjs/internal/observable/of';
import { SnackBarService } from '../snackBar/snack-bar.service';
import { Observable, Subject } from 'rxjs';
import { Istd } from '../../models/student';

@Injectable({
  providedIn: 'root'
})
export class StdService {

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
    private _snackBar: SnackBarService
  ) { }

  private _editStdSub$ : Subject<Istd> = new Subject<Istd>()
  public _editStdSubObs$ : Observable<Istd> = this._editStdSub$.asObservable() 

  fetchAllStd() {
    return of(this.students)
  }

  onStdAdd(std: Istd) {
    return of(std)
  }

  onRemoveStd(id: number) : Observable<Istd> {
    let getIndex = this.students.findIndex(s => s.id == id)
    this.students.splice(getIndex, 1)
    this._snackBar.openSnackBar(`The Student With id ${id} is Removed Successfully.`)
    return of(this.students[0])
  }
  
  onStdEdit(std : Istd){
    this._editStdSub$.next(std)

  }

  onStdUpdate(std : Istd){
    let getIndex = this.students.findIndex(s => s.id == std.id)
    this.students[getIndex] = std
    this._snackBar.openSnackBar(`The Student With id ${std.id} is Updated Successfully.`)

    return of(std)
  }

}



