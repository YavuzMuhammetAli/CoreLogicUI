import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { LanguageService } from '../services/language.service';

/**
 * Adds the UI language chosen by the user (TR/EN) to every request as an Accept-Language
 * header. UseRequestLocalization in the backend Program.cs reads it and sets
 * CultureInfo.CurrentUICulture; Business.Constants.Messages returns localized messages
 * for that culture.
 */
export const languageInterceptor: HttpInterceptorFn = (req, next) =>
  next(req.clone({ headers: req.headers.set('Accept-Language', inject(LanguageService).lang()) }));
