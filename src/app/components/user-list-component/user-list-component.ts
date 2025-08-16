import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { Router } from '@angular/router'
import { UserService } from '../../services/user.service';
import { User } from '../../constants/constants';
import { faUserMinus, faLock, faUnlock, faKey  } from '@fortawesome/free-solid-svg-icons';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-user-list-component',
  standalone: false,
  templateUrl: './user-list-component.html',
})
export class UserListComponent implements OnInit, OnDestroy {

  public faUserMinus = faUserMinus;
  public faLock = faLock;
  public faUnlock = faUnlock;
  public faKey   = faKey;
  public users: User[] = [];
  private sub = new Subscription();

  constructor(
    private userService: UserService,
    private router: Router,
    private auth: AuthService,
  ) {}

  ngOnInit() {
    this.loadUsers();
  }

  private loadUsers(): void {
    this.sub.add(
      this.userService.getUsers().subscribe(list => {
        this.users = list.filter(u => u.login !== 'SuperAdmin');
      })
    );
  }

  public onAdd(): void {
    void this.router.navigate(['/users/new']);
  }

  public onDelete(id: string): void {
    this.userService.deleteUser(id).subscribe(() => {
      if (this.auth.currentUser?._id === id) {
        this.auth.logout();
      } else {
        this.loadUsers()
      }
    });
  }

  public onToggleActive(user: User): void {
    const action = user.isActive ? 'заблокировать' : 'разблокировать';
    if (confirm(`Вы действительно хотите ${action} '${user.login}'?`)) {
      this.userService
        .toggleActive(user._id, !user.isActive)
        .subscribe(() => this.loadUsers());
    }
  }

  public onChangePassword(id: string): void {
    const newPass = prompt('Введите новый пароль:');
    if (newPass) {
      this.userService
        .changePassword(id, newPass)
        .subscribe(({ message }) => alert(message));
    }
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
  }

}
