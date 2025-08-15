import { Component } from '@angular/core';
import { Login } from './login/login';
import { CadastroCarteira } from "./cadastro-carteira/cadastro-carteira";
import {FormControl, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {MatSelectModule} from '@angular/material/select';
import {MatFormFieldModule} from '@angular/material/form-field';
import { MenuComponent } from './menu/menu.component';
import { MatIconModule } from '@angular/material/icon';



@Component({
  selector: 'app-root',
  imports: [ MatIconModule,MenuComponent,Login,CadastroCarteira,MatFormFieldModule, MatSelectModule, FormsModule, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'Login';
}
