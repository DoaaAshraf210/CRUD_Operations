import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { apiService } from '../../Services/api.service';
import { VMHttp } from '../../Models/vmhttp';
import { passwordMatch } from '../../CustomValidation/passwordMatch.vaildator';
import { NgIf } from '@angular/common';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-register',
  imports: [RouterLink, ReactiveFormsModule, NgIf, TranslateModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {
  formRegister!: FormGroup;
  language: string;

  constructor(
    private fb: FormBuilder,
    private toastr: ToastrService,
    private _apiService: apiService,
    private router: Router,
    private translate: TranslateService
  ) {
    this.language = translate.currentLang;
  }

  ngOnInit() {
    this.createForm();
  }

  createForm() {
    this.formRegister = this.fb.group(
      {
        username: [
          '',
          [
            Validators.required,
            Validators.pattern('^[\u0621-\u064A\u0660-\u0669A-Za-z0-9_-]{3,}$'),
          ],
        ],
        email: ['', [Validators.required, Validators.email]],
        password: [
          '',
          [
            Validators.required,
            Validators.minLength(5),
            Validators.maxLength(15),
          ],
        ],
        confirmPassword: ['', [Validators.required, Validators.minLength(5)]],
      },
      { validators: passwordMatch }
    );
  }

  signUp() {
    let model: VMHttp = {
      username: this.formRegister.value['username'],
      email: this.formRegister.value['email'],
      password: this.formRegister.value['password'],
      role: 'user',
    };

    this._apiService.createAccount(model).subscribe({
      next: (response: any) => {
        // Use translation keys for Toastr messages
        this.toastr.success(
          this.translate.instant('REGISTER.SUCCESS_MESSAGE'),
          this.translate.instant('REGISTER.GREETING', {
            username: model.username,
          })
        );
        localStorage.setItem('user_token', response.token);
        this.router.navigate(['/tasks']);
      },
    });
  }

  // Getters for form controls
  get username() {
    return this.formRegister.get('username');
  }

  get email() {
    return this.formRegister.get('email');
  }

  get password() {
    return this.formRegister.get('password');
  }

  get confirmPassword() {
    return this.formRegister.get('confirmPassword');
  }

  changeLanguage() {
    if (this.language == 'en') {
      localStorage.setItem('language', 'ar');
    } else {
      localStorage.setItem('language', 'en');
    }
    window.location.reload();
  }
}
