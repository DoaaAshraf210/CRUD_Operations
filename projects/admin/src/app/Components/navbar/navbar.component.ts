import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
  imports: [RouterLink, RouterLinkActive, TranslateModule, CommonModule],
})
export class NavbarComponent {
  language: any;
  dir: any = 'ltr';
  constructor(private translate: TranslateService) {
    this.language = translate.currentLang;
    this.language = localStorage.getItem('language') || 'en';
    translate.use(this.language);
    this.dir = this.language == 'en' ? 'ltr' : 'rtl';
  }
  changeLanguage() {
    if (this.language == 'en') localStorage.setItem('language', 'ar');
    else localStorage.setItem('language', 'en');
    window.location.reload();
  }
  logout() {
    localStorage.removeItem('admin_token');
  }
}
