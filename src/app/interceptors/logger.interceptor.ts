import {
  HttpInterceptor, HttpRequest,
  HttpHandler, HttpEvent
} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { LoggerService} from '../services/logger.service';

@Injectable()
export class LoggerInterceptor implements HttpInterceptor {
  constructor(private logger: LoggerService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    if (req.url.endsWith('/api/logs')) {
      return next.handle(req);
    }

    this.logger.log(`Вызов API: ${req.method} ${req.urlWithParams}`);
    return next.handle(req).pipe(
      tap({
        error: err => this.logger.log(`Ошибка API: ${req.method} ${req.url}`,)
      })
    );
  }
}
