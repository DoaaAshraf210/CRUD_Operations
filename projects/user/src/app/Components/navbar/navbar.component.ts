import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
  imports: [RouterLink, RouterLinkActive, TranslateModule],
})
export class NavbarComponent {
  language: any;
  constructor(private translate: TranslateService) {
    this.language = translate.currentLang;
  }
  changeLanguage() {
    if (this.language == 'en') localStorage.setItem('language', 'ar');
    else localStorage.setItem('language', 'en');
    window.location.reload();
  }
  logout() {
    localStorage.removeItem('user_token');
  }
}
