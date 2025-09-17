import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MenulaterComponent } from './menulater.component';

describe('MenulaterComponent', () => {
  let component: MenulaterComponent;
  let fixture: ComponentFixture<MenulaterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MenulaterComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MenulaterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
