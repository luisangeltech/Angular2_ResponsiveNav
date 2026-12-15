import { Location } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { FlexLayoutModule } from '@angular/flex-layout';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { AccountComponent } from './account/account.component';
import { routes } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { LayoutComponent } from './layout/layout.component';
import { MaterialModule } from './material/material.module';
import { HeaderComponent } from './navigation/header/header.component';
import { SidenavListComponent } from './navigation/sidenav-list/sidenav-list.component';
import { OwnerComponent } from './owner/owner.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        RouterTestingModule.withRoutes(routes),
        NoopAnimationsModule,
        MaterialModule,
        FlexLayoutModule
      ],
      declarations: [
        AppComponent,
        LayoutComponent,
        HeaderComponent,
        SidenavListComponent,
        HomeComponent,
        OwnerComponent,
        AccountComponent
      ]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it(`should have as title 'ResponsiveNav'`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('ResponsiveNav');
  });

  it('should render navigation layout shell', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-header')).toBeTruthy();
    expect(compiled.querySelector('mat-sidenav')).toBeTruthy();
    expect(compiled.querySelector('app-sidenav-list')).toBeTruthy();
    expect(compiled.querySelector('router-outlet')).toBeTruthy();
    expect(compiled.querySelector('app-header a')?.textContent).toContain('Owner-Account');
  });

  it('should navigate across /home, /owner, /account and fallback unknown routes to /home', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    const router = TestBed.inject(Router);
    const location = TestBed.inject(Location);

    fixture.ngZone?.run(() => {
      router.initialNavigation();
    });
    await fixture.whenStable();
    fixture.detectChanges();
    expect(location.path()).toBe('/home');

    await fixture.ngZone?.run(() => router.navigate(['/owner']));
    fixture.detectChanges();
    expect(location.path()).toBe('/owner');
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Owner Actions');

    await fixture.ngZone?.run(() => router.navigate(['/account']));
    fixture.detectChanges();
    expect(location.path()).toBe('/account');
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Account Actions');

    await fixture.ngZone?.run(() => router.navigate(['/non-existent']));
    fixture.detectChanges();
    expect(location.path()).toBe('/home');
  });
});
