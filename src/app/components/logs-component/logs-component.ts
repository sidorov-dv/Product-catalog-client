import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { LoggerService } from '../../services/logger.service';
import { LogEntry } from '../../constants/constants';

@Component({
  selector: 'app-logs-component',
  standalone: false,
  templateUrl: './logs-component.html',
})
export class LogsComponent implements OnInit, OnDestroy {

  logs: LogEntry[] = [];
  private sub = new Subscription();

  constructor(private logService: LoggerService) {}

  ngOnInit(): void {
    this.sub.add(
      this.logService.getLogs().subscribe(list => {
        this.logs = list;
      })
    );
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

}
