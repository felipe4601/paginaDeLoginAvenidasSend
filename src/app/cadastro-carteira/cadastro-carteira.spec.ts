import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CadastroCarteira } from './cadastro-carteira';

describe('CadastroCarteira', () => {
  let component: CadastroCarteira;
  let fixture: ComponentFixture<CadastroCarteira>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CadastroCarteira]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CadastroCarteira);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
