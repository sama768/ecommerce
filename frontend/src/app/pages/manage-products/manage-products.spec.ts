import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';

import { ManageProducts } from './manage-products';

describe('ManageProducts', () => {
  let component: ManageProducts;
  let fixture: ComponentFixture<ManageProducts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManageProducts],
      providers: [provideHttpClient(), provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(ManageProducts);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
