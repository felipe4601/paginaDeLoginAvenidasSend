import { Component } from '@angular/core';

@Component({
  selector: 'app-login',
  imports: [],
  template: ` <section>
      <form>
        <input type="text" placeholder="Filter by city" />
        <button class="primary" type="button">Search</button>
      </form>
    </section>
  `,
  templateUrl: './login.html',

  styleUrl: './login.css',

})
export class Login {
  //Variáveis de imagem
  logotipo: string = 'logotipo-removebg-preview.png';
}
