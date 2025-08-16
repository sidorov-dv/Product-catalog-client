import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';
import { UserRole } from '../../constants/constants';

@Component({
  selector: 'app-user-form-component',
  standalone: false,
  templateUrl: './user-form-component.html',
})
export class UserFormComponent implements OnInit {

  public form!: FormGroup;
  public submitted = false;
  public roles: UserRole[] = ['simple', 'advanced', 'admin'];

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private router: Router
  ) {}

  ngOnInit() {

    this.form = this.fb.group({
      login: ['', Validators.required],
      password: ['', Validators.required],
      role: ['simple', Validators.required],
      isActive: [true, Validators.required]
    });

  }

  public submit() {
    this.submitted = true;
    if (this.form.invalid) {
      return;
    }
    const user = this.form.value;
    this.userService.createUser(user).subscribe(() => {
      void this.router.navigate(['/users']);
    });
  }

  public cancel() {
    void this.router.navigate(['/users']);
  }

  public control(name: string): AbstractControl {
    return this.form.get(name)!;
  }

}
