import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Exercici8 } from './exercici8';

describe('Exercici8', () => {
  let component: Exercici8;
  let fixture: ComponentFixture<Exercici8>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Exercici8],
    }).compileComponents();

    fixture = TestBed.createComponent(Exercici8);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
