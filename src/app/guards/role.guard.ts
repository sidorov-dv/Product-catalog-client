import { Injectable } from '@angular/core';
import {
  CanActivate, ActivatedRouteSnapshot, Router
} from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({ providedIn: 'root' })
export class RoleGuard implements CanActivate {
  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    const expectedRoles: string[] = route.data['roles'] || [];
    const user = this.auth.currentUser;

    if (!user || !expectedRoles.includes(user.role)) {
      void this.router.navigate(['/']);
      return false;
    }
    return true;
  }
}
