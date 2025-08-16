import { Component, OnInit, OnDestroy } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { User } from '../../constants/constants'
import { faUser,
  faArrowRight,
  faArrowLeft,
  faAngleDown,
  faAngleUp, faList, faUsers, faClipboardList } from '@fortawesome/free-solid-svg-icons';
import { faElementor, faProductHunt } from '@fortawesome/free-brands-svg-icons';
import { SearchService } from '../../services/search.service';
import {ActivatedRoute, NavigationEnd, Router} from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-main-layout-component',
  standalone: false,
  templateUrl: './main-layout-component.html',
})
export class MainLayoutComponent implements OnInit, OnDestroy {

  private sub = new Subscription();
  private currentUrl: string = '';
  public isCollapsed = false;
  public openUserMenu = false;
  public faUser = faUser;
  public faElementor = faElementor;
  public faArrowRight = faArrowRight;
  public faArrowLeft = faArrowLeft;
  public faAngleDown = faAngleDown;
  public faAngleUp = faAngleUp;
  public faProductHunt = faProductHunt;
  public faList = faList;
  public faUsers = faUsers;
  public faClipboardList = faClipboardList;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private auth: AuthService,
    private searchService: SearchService,
  ) {}

  ngOnInit() {
    this.subscribeCurrentUrl();
  }

  private subscribeCurrentUrl(): void {
    this.sub.add(
      this.router.events
        .subscribe(event => {
          if (event instanceof NavigationEnd) {
            this.currentUrl = event.url || '';
          }
        }),
    );
  }

  public get user(): User | null {
    return this.auth.currentUser;
  }

  public get isAdmin(): boolean {
    return this.user?.role === 'admin';
  }

  public get isNotSimple(): boolean {
    return this.user?.role !== 'simple';
  }

  public toggleSidebar() {
    this.isCollapsed = !this.isCollapsed;
  }

  public onInput($event: any): void {
    const value = ($event.target as HTMLInputElement).value;
    this.searchService.setSearch(value);
    if (!this.currentUrl.endsWith('products')) {
      void this.router.navigate(['/products']);
    }
  }

  public resetSearchOnBlur($event: any): void {
    ($event.target as HTMLInputElement).value = '';
    this.searchService.setSearch('');
  }

  public logout() {
    this.auth.logout();
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
  }

}
