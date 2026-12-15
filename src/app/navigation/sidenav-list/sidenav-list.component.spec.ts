import { Component } from '@angular/core';
import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { RouterTestingModule } from '@angular/router/testing';
import { MaterialModule } from '../../material/material.module';
import { SidenavListComponent } from './sidenav-list.component';

@Component({ template: '' })
class DummyRouteComponent {}

describe('SidenavListComponent', () => {
  let component: SidenavListComponent;
  let fixture: ComponentFixture<SidenavListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        RouterTestingModule.withRoutes([
          { path: 'home', component: DummyRouteComponent },
          { path: 'owner', component: DummyRouteComponent },
          { path: 'account', component: DummyRouteComponent }
        ]),
        NoopAnimationsModule,
        MaterialModule
      ],
      declarations: [SidenavListComponent, DummyRouteComponent]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SidenavListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create and render visible link text with routes /home, /owner, /account', () => {
    const links = Array.from(fixture.nativeElement.querySelectorAll('a[mat-list-item]')) as HTMLAnchorElement[];
    const routerLinks = links.map(a => a.getAttribute('routerLink'));
    expect(routerLinks).toEqual(['/home', '/owner', '/account']);

    const firstLinkColor = getComputedStyle(links[0]).color;
    expect(firstLinkColor).not.toBe('rgb(255, 255, 255)');
  });

  it('should emit sidenavClose when a navigation item is clicked', fakeAsync(() => {
    spyOn(component.sidenavClose, 'emit');
    const firstLink = fixture.nativeElement.querySelector('a[mat-list-item]') as HTMLAnchorElement;
    firstLink.click();
    tick();
    expect(component.sidenavClose.emit).toHaveBeenCalledTimes(1);
  }));
});
