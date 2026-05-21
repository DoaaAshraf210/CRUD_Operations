import { Component, Inject, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { apiService } from '../../Services/api.service';
import { CommonModule } from '@angular/common';
import moment from 'moment';
import { ToastrModule, ToastrService } from 'ngx-toastr';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { ConfirmationComponent } from '../confirmation/confirmation.component';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-add-task',
  imports: [
    TranslateModule,
    ReactiveFormsModule,
    CommonModule,
    ToastrModule,
    MatDialogModule,
  ],

  templateUrl: './add-task.component.html',
  styleUrl: './add-task.component.css',
})
export class AddTaskComponent implements OnInit {
  formToAddNewTask!: FormGroup;
  formValues: any;
  fileName: string = 'No File Chosen';
  users: any = [];
  language: any;
  dir: any = 'ltr';
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: FormBuilder,
    private _apiService: apiService,
    private toastr: ToastrService,
    private dialog: MatDialogRef<AddTaskComponent>,
    private matDialog: MatDialog,
    private translate: TranslateService
  ) {
    this.language = localStorage.getItem('language') || 'en';
    translate.use(this.language);
    this.dir = this.language == 'en' ? 'ltr' : 'rtl';
    this.getUsersDataFromObservable();
  }
  ngOnInit(): void {
    this.createForm();
  }
  getUsersDataFromObservable() {
    this._apiService.userData$.subscribe((res: any) => {
      this.users = this.mappingData(res.data);
    });
  }
  mappingData(data: any) {
    let newData = data?.map((item: any) => {
      return {
        name: item.username,
        id: item._id,
      };
    });
    return newData;
  }
  createForm() {
    this.formToAddNewTask = this.fb.group({
      title: [
        this.data?.title || '',
        [Validators.required, Validators.minLength(5)],
      ],
      userId: [this.data?.userId._id || '', [Validators.required]],
      image: [this.data?.image || '', [Validators.required]],
      description: [this.data?.description || '', [Validators.required]],
      deadline: [
        this.data ? this.data?.deadline.split('/').reverse().join('-') : '',
        [Validators.required],
      ],
    });
    this.formValues = this.formToAddNewTask.value;
  }
  addNewTask() {
    let formData = this.prepareFormData();
    this._apiService.createTask(formData).subscribe({
      next: () => {
        const successMessage = this.translate.instant('TASK_CREATED_SUCCESS');
        this.toastr.success(successMessage);
        this.dialog.close(true);
      },
    });
  }
  editTask() {
    let formData = this.prepareFormData();
    this._apiService.updateTask(formData, this.data._id).subscribe({
      next: () => {
        const UPDATEDMessage = this.translate.instant('TASK_UPDATED_SUCCESS');
        this.toastr.success(UPDATEDMessage);
        this.dialog.close(true);
      },
    });
  }
  prepareFormData() {
    let dateFormat = moment(this.formToAddNewTask.value['deadline']).format(
      'DD/MM/YYYY'
    );
    let formData = new FormData();
    Object.entries(this.formToAddNewTask.value).forEach(([key, value]: any) => {
      if (key == 'deadline') formData.append(key, dateFormat);
      else formData.append(key, value);
    });
    return formData;
  }
  selectImage(event: any) {
    this.fileName = event.target.value;
    this.formToAddNewTask.get('image')?.setValue(event.target.files[0]);
  }
  closePopup() {
    let hasChanges = false;
    Object.keys(this.formValues).forEach((item: any) => {
      if (this.formValues[item] !== this.formToAddNewTask.value[item])
        hasChanges = true;
    });
    if (hasChanges) {
      const dialogRef = this.matDialog.open(ConfirmationComponent, {
        width: '500px',
        disableClose: true,
      });
    } else {
      this.dialog.close();
    }
  }
}
