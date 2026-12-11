import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';

import { DashboardError } from './dashboard-error';

@Component({ template: '' })
class DummyHome {}

describe('DashboardError', () => {
  let component: DashboardError;
  let fixture: ComponentFixture<DashboardError>;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardError],
      providers: [
        provideRouter([
          { path: '', component: DummyHome },
          { path: 'some-error', component: DummyHome },
        ]),
      ],
    }).compileComponents();

    router = TestBed.inject(Router);
    fixture = TestBed.createComponent(DashboardError);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display the error image, message, and home button', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const img = compiled.querySelector('img');
    const message = compiled.querySelector('.dashboard-error-message');
    const button = compiled.querySelector('button');

    expect(img?.getAttribute('src')).toBe('assets/images/dashboard-error.png');
    expect(message?.textContent?.trim()).toBe('حدث خطأ غير متوقع. يرجى المحاولة لاحقًا');
    expect(button?.textContent?.trim()).toBe('الذهاب للرئيسية');
  });

  it('should navigate to / when clicking the button', async () => {
    await router.navigateByUrl('/some-error');
    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    button.click();
    await fixture.whenStable();

    expect(router.url).toBe('/');
  });
});
