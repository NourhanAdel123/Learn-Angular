import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';

import { DashboardError } from './dashboard-error';

@Component({ template: '' })
class DummyHome {}

describe('DashboardError', () => {
  let component: DashboardError;
  let fixture: ComponentFixture<DashboardError>;
  let router: Router;
  let translate: TranslateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardError],
      providers: [
        provideRouter([
          { path: '', component: DummyHome },
          { path: 'some-error', component: DummyHome },
        ]),
        provideTranslateService({ fallbackLang: 'en', lang: 'ar' }),
      ],
    }).compileComponents();

    translate = TestBed.inject(TranslateService);
    translate.setTranslation('ar', {
      DASHBOARD_ERROR: {
        ARIA_LABEL: 'خطأ في لوحة التحكم',
        IMAGE_ALT: 'حدث خطأ غير متوقع',
        MESSAGE: 'حدث خطأ غير متوقع. يرجى المحاولة لاحقًا',
        HOME_BUTTON: 'الذهاب للرئيسية',
      },
    });
    translate.setTranslation('en', {
      DASHBOARD_ERROR: {
        ARIA_LABEL: 'Dashboard error',
        IMAGE_ALT: 'An unexpected error occurred',
        MESSAGE: 'An unexpected error occurred. Please try again later.',
        HOME_BUTTON: 'Go to Home',
      },
    });
    translate.use('ar');

    router = TestBed.inject(Router);
    fixture = TestBed.createComponent(DashboardError);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display the translated error image, message, and home button', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const img = compiled.querySelector('img');
    const message = compiled.querySelector('.dashboard-error-message');
    const button = compiled.querySelector('button');

    expect(img?.getAttribute('src')).toBe('assets/images/dashboard-error.png');
    expect(img?.getAttribute('alt')).toBe('حدث خطأ غير متوقع');
    expect(message?.textContent?.trim()).toBe('حدث خطأ غير متوقع. يرجى المحاولة لاحقًا');
    expect(button?.textContent?.trim()).toBe('الذهاب للرئيسية');
  });

  it('should update text when language changes to en', async () => {
    translate.use('en');
    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.dashboard-error-message')?.textContent?.trim()).toBe(
      'An unexpected error occurred. Please try again later.',
    );
    expect(compiled.querySelector('button')?.textContent?.trim()).toBe('Go to Home');
  });

  it('should navigate to / when clicking the button', async () => {
    await router.navigateByUrl('/some-error');
    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    button.click();
    await fixture.whenStable();

    expect(router.url).toBe('/');
  });
});
