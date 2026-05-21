import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { Router, RouterLink } from '@angular/router';
import { apiService } from '../../Services/api.service';
import { CommonModule } from '@angular/common';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    RouterLink,
    CommonModule,
    TranslateModule,
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
  encapsulation: ViewEncapsulation.None, // Disable encapsulation
})
export class LoginComponent implements OnInit {
  formLogin!: FormGroup;
  language: any;
  constructor(
    private fb: FormBuilder,
    private translate: TranslateService,
    private _apiService: apiService,
    private router: Router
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
          Validators.maxLength(15),
        ],
      ],
      role: ['user'],
    });
  }
  login() {
    this._apiService.signIn(this.formLogin.value).subscribe({
      next: (response: any) => {
        localStorage.setItem('user_token', response.token);
        this.router.navigate(['/tasks']);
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
