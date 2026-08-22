import { Component } from '@angular/core';

import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { Router } from '@angular/router';

import { AuthService } from '../../services/auth.service';
import { LoginData } from '../../models/user';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  loginForm: FormGroup;

  errorMessage = '';
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {

    this.loginForm =
      this.fb.group({

        email: [
          '',
          [
            Validators.required,
            Validators.email
          ]
        ],

        password: [
          '',
          [
            Validators.required,
            Validators.minLength(6)
          ]
        ]

      });
  }

  login(): void {

    this.errorMessage = '';

    if (this.loginForm.invalid) {

      this.loginForm.markAllAsTouched();

      return;
    }

    this.isLoading = true;

    const loginData: LoginData = {
      email: this.loginForm.value.email,
      password: this.loginForm.value.password
    };

    this.authService
      .login(loginData)
      .subscribe({

        next: () => {

          this.isLoading = false;

          this.router.navigate(
            ['/products']
          );
        },

        error: error => {

          this.isLoading = false;

          if (error.error?.error) {

            this.errorMessage =
              error.error.error;

          } else if (
            error.error?.errors?.length
          ) {

            this.errorMessage =
              error.error.errors[0].msg;

          } else {

            this.errorMessage =
              'Login failed';
          }
        }
      });
  }
}