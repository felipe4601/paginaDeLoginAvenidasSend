import { Component, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { CommonModule } from '@angular/common';

interface MenuOpcao {
  id: string;
  label: string;
  icon: string;
  isActive?: boolean;
  isExpanded?: boolean;
  subOpcoes?: SubOpcao[];
}

interface SubOpcao {
  id: string;
  label: string;
  isActive?: boolean;
}

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [MatToolbarModule, MatButtonModule, MatIconModule, CommonModule],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css'
})
export class MenuComponent {
  menuOpcoes = signal<MenuOpcao[]>([
    {
      id: 'home',
      label: 'Home',
      icon: 'home',
      isActive: true,
      subOpcoes: []
    },
    {
      id: 'opcao1',
      label: 'Opção 1',
      icon: 'done',
      subOpcoes: []
    },
    {
      id: 'opcao2',
      label: 'Opção 2',
      icon: 'done',
      subOpcoes: []
    },
    {
      id: 'opcao3',
      label: 'Opção 3',
      icon: 'done',
      subOpcoes: []
    },
  ]);

  setActive(menuOpcao: MenuOpcao): void {
    this.menuOpcoes.update(opcoes => 
      opcoes.map(opcao => ({
        ...opcao,
        isActive: opcao.id === menuOpcao.id,
        isExpanded: opcao.id === menuOpcao.id && opcao.subOpcoes?.length
          ? !opcao.isExpanded
          : opcao.isExpanded,
        subOpcoes: opcao.subOpcoes?.map(sub => ({ ...sub, isActive: false }))
      }))
    );
  }

  setActiveSubOpcao(menuOpcao: MenuOpcao, subOpcao: SubOpcao, event: Event): void {
    event.stopPropagation();
    
    this.menuOpcoes.update(opcoes => 
      opcoes.map(opcao => ({
        ...opcao,
        isActive: opcao.id === menuOpcao.id,
        subOpcoes: opcao.subOpcoes?.map(sub => ({
          ...sub,
          isActive: sub.id === subOpcao.id
        }))
      }))
    );
  }

  trackByFn(index: number, item: MenuOpcao): string {
    return item.id;
  }
}