import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
@Component({
  selector: 'app-confirmation',
  imports: [CommonModule, TranslateModule],
  templateUrl: './confirmation.component.html',
  styleUrl: './confirmation.component.css',
})
export class ConfirmationComponent {
  language: any;
  dir: any = 'ltr';
  constructor(
    private dialog: MatDialogRef<ConfirmationComponent>,
    private matDialog: MatDialog,
    private translate: TranslateService
  ) {
    this.language = localStorage.getItem('language') || 'en';
    translate.use(this.language);
    this.dir = this.language == 'en' ? 'ltr' : 'rtl';
  }
  confirm() {
    this.matDialog.closeAll();
  }
  ignore() {
    this.dialog.close();
  }
}
