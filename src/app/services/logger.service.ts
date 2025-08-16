import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AuthService } from './auth.service';
import { API_LOGS, LogEntry } from '../constants/constants';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class LoggerService {

  constructor(
    private http: HttpClient,
    private auth: AuthService
  ) {}

  public log(operation: string): void {
    const user = this.auth.currentUser?.login || 'anonymous';
    this.http.post(API_LOGS, { user, operation }).subscribe({
      error: err => console.error('Logging failed', err)
    });
  }

  public getLogs(): Observable<LogEntry[]> {
    return this.http.get<LogEntry[]>(API_LOGS);
  }
}
