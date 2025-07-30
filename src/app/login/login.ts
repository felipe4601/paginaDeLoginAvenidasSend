import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',

  styleUrl: './login.css',

})
export class Login {
  //Variáveis de imagem
  logotipo: string = 'logotipo-removebg-preview.png';

  email = '';
  senha = '';

  mostrarValor() {
    if(!this.email || !this.senha) {
      alert('Por favor, preencha todos os campos!');
      return;
    }

    console.log('Tentativa de login com:', {
    email: this.email,
    senha: this.senha
    
  });

  alert(`Login realizado com: ${this.email}`);
  }

  
  
  
}