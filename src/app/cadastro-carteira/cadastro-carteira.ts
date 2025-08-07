import { Component } from '@angular/core';
import { FormsModule, FormControl, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import {MatSelectModule} from '@angular/material/select';
import {MatFormFieldModule} from '@angular/material/form-field';


@Component({
  selector: 'app-cadastro-carteira',
  imports: [CommonModule, FormsModule,MatFormFieldModule, MatSelectModule, FormsModule, ReactiveFormsModule],
  templateUrl: './cadastro-carteira.html',
  styleUrl: './cadastro-carteira.css'
})
export class CadastroCarteira {
  // component.ts 
  topping = new FormControl('');
  toppingList: string[] = ['ACC','A','A1','B','B1','C','C1','D','D1','BE','C3','C1E','DE','D1E']
  
 maxIdade: number = 0;
  veiculosAutorizados: string = "A";
  observacoes: string = "A";

  abrirLista: String = "6364352.png"
  logotipo: String = "logotipo-removebg-preview.png"

}
export class SelectMultipleExample {
 
}




