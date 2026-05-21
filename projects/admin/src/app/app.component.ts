import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NgxSpinnerModule } from 'ngx-spinner';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NgxSpinnerModule, TranslateModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'Admin';
  language: any;
  dir: string = 'ltr';
  constructor(private translate: TranslateService) {
    this.language = localStorage.getItem('language') || 'en';
    translate.use(this.language);
    this.dir = this.language == 'en' ? 'ltr' : 'rtl';
  }
}
