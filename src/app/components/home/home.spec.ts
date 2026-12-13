import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideStore } from '@ngrx/store';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { counterReducer } from '../../store/counter/counter.reducer';
import { langReducer } from '../../store/language/language.reducer';

import { Home } from './home';

describe('Home', () => {
  let component: Home;
  let fixture: ComponentFixture<Home>;
  let translate: TranslateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [
        provideRouter([]),
        provideStore({ counter: counterReducer, language: langReducer }),
        provideTranslateService({ fallbackLang: 'en', lang: 'ar' }),
      ],
    }).compileComponents();

    translate = TestBed.inject(TranslateService);
    translate.setTranslation('ar', {
      HOME: { TITLE: 'الصفحة الرئيسية!' },
      DASHBOARD_ERROR: {
        ARIA_LABEL: 'خطأ في لوحة التحكم',
        IMAGE_ALT: 'حدث خطأ غير متوقع',
        MESSAGE: 'حدث خطأ غير متوقع. يرجى المحاولة لاحقًا',
        HOME_BUTTON: 'الذهاب للرئيسية',
      },
    });
    translate.setTranslation('en', {
      HOME: { TITLE: 'Home works!' },
      DASHBOARD_ERROR: {
        ARIA_LABEL: 'Dashboard error',
        IMAGE_ALT: 'An unexpected error occurred',
        MESSAGE: 'An unexpected error occurred. Please try again later.',
        HOME_BUTTON: 'Go to Home',
      },
    });

    fixture = TestBed.createComponent(Home);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render dashboard-error component and switch languages via TranslateService', async () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-dashboard-error')).toBeTruthy();
    expect(compiled.querySelector('p')?.textContent).toContain('الصفحة الرئيسية!');

    component.useLanguage('en');
    fixture.detectChanges();
    await fixture.whenStable();

    expect(compiled.querySelector('p')?.textContent).toContain('Home works!');
    expect(compiled.querySelector('.dashboard-error-message')?.textContent?.trim()).toBe(
      'An unexpected error occurred. Please try again later.',
    );
  });
});
