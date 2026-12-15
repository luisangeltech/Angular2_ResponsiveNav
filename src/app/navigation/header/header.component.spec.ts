import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FlexLayoutModule } from '@angular/flex-layout';
import { RouterTestingModule } from '@angular/router/testing';
import { MaterialModule } from '../../material/material.module';
import { HeaderComponent } from './header.component';

describe('HeaderComponent', () => {
  let component: HeaderComponent;
  let fixture: ComponentFixture<HeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        RouterTestingModule,
        MaterialModule,
        FlexLayoutModule
      ],
      declarations: [HeaderComponent]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create and emit sidenavToggle when menu button is clicked', () => {
    spyOn(component.sidenavToggle, 'emit');
    const button = fixture.nativeElement.querySelector('button[mat-icon-button]') as HTMLButtonElement;
    expect(button).toBeTruthy();
    button.click();
    expect(component.sidenavToggle.emit).toHaveBeenCalledTimes(1);
  });

  it('should expose links to /home, /owner, and /account', () => {
    const links = Array.from(fixture.nativeElement.querySelectorAll('a')) as HTMLAnchorElement[];
    const routerLinks = links.map(a => a.getAttribute('routerLink'));
    expect(routerLinks).toContain('/home');
    expect(routerLinks).toContain('/owner');
    expect(routerLinks).toContain('/account');
  });
});
