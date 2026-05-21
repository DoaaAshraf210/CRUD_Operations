import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { apiService } from '../../Services/api.service';
import { CommonModule } from '@angular/common';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, CommonModule, TranslateModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
  encapsulation: ViewEncapsulation.None, // Disable encapsulation
})
export class LoginComponent implements OnInit {
  formLogin!: FormGroup;
  language: any;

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
    this.formLogin = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: [
        '',
        [
          Validators.required,
          Validators.minLength(5),
          Validators.maxLength(20),
        ],
      ],
      role: 'admin',
    });
  }

  login() {
    this._apiService.login(this.formLogin.value).subscribe({
      next: (response: any) => {
        localStorage.setItem('admin_token', response.token);

        // Get the translated success message
        const successMessage = this.translate.instant('LOGIN_SUCCESS');
        this.toastr.success(successMessage);

        this.router.navigate(['/admin/users']);
      },
    });
  }

  get email() {
    return this.formLogin.get('email');
  }

  get password() {
    return this.formLogin.get('password');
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
