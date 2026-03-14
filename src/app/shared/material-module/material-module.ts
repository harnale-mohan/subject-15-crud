import { NgModule } from "@angular/core";
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule} from '@angular/material/card';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatIconModule} from '@angular/material/icon'
import { MatDialogModule } from "@angular/material/dialog";
import { MatDividerModule} from '@angular/material/divider'

let matArr = [MatButtonModule, MatCardModule, MatSnackBarModule, MatIconModule, MatDialogModule, MatDividerModule]

@NgModule({
    imports : [...matArr],
    exports : [...matArr]
})

export class MaterialModule{

}