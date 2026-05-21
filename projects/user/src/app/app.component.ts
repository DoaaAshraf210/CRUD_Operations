import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { NgxSpinnerModule } from 'ngx-spinner';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NgxSpinnerModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'User';
  language: any;
  dir: string = 'ltr';
  constructor(private translate: TranslateService) {
    this.language = localStorage.getItem('language') || 'en';
    translate.use(this.language);
    this.dir = this.language == 'en' ? 'ltr' : 'rtl';
  }
}
