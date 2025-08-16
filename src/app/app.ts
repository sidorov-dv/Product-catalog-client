import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { LoggerService } from './services/logger.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
})
export class App implements OnInit, OnDestroy {

  private sub = new Subscription();

  constructor(
    private router: Router,
    private logger: LoggerService
  ) {}

  ngOnInit() {
    this.sub.add(
      this.router.events.subscribe(ev => {
        if (ev instanceof NavigationEnd) {
          this.logger.log(`Переход на URL ${ev.urlAfterRedirects}`);
        }
      }),
    );
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
  }

}
