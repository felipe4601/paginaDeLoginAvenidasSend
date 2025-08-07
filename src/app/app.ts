import { Component } from '@angular/core';
import { Login } from './login/login';
import { CadastroCarteira } from "./cadastro-carteira/cadastro-carteira";
import {FormControl, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {MatSelectModule} from '@angular/material/select';
import {MatFormFieldModule} from '@angular/material/form-field';


@Component({
  selector: 'app-root',
  imports: [ Login,CadastroCarteira,MatFormFieldModule, MatSelectModule, FormsModule, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'Login';
}
