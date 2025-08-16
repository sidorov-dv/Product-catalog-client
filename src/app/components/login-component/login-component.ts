import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-login-component',
  standalone: false,
  templateUrl: './login-component.html',
})
export class LoginComponent implements OnInit {
  public form!: FormGroup;
  public submitted = false;
  public isVisiblePassword = false;
  public errorMessage = '';
  public faEye = faEye;
  public faEyeSlash = faEyeSlash;

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    if (this.auth.isAuthenticated()) {
      void this.router.navigate(['/products']);
    }
    this.form = this.fb.group({
      login: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  public toggleVisiblePas(event: MouseEvent) {
    event.stopPropagation();
    event.preventDefault();
    this.isVisiblePassword = !this.isVisiblePassword;
  }

  public control(name: string): AbstractControl {
    return this.form.get(name)!;
  }

  public submit(): void {
    this.submitted = true;
    this.errorMessage = '';

    if (this.form.invalid) {
      return;
    }

    const { login, password } = this.form.value;
    this.auth.login(login, password).subscribe({
      next: () => this.router.navigate(['/products']),
      error: (err) => {
        this.errorMessage = err?.error?.message || 'Неизвестная ошибка';
      }
    });
  }

}
