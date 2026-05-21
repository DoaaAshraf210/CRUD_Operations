import { Component, OnInit } from '@angular/core';
import { apiService } from '../../Services/api.service';

import { MatDialog } from '@angular/material/dialog';
import { AddTaskComponent } from '../add-task/add-task.component';
import { CommonModule, NgFor, NgIf } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { provideNativeDateAdapter } from '@angular/material/core';
import moment from 'moment';
import { NgxPaginationModule } from 'ngx-pagination';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-tasks',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    NgxPaginationModule,
    TranslateModule,
    CommonModule,
  ],
  providers: [provideNativeDateAdapter()],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css',
})
export class TasksComponent implements OnInit {
  dataSource: any = [];
  language: any;
  dir: any = 'ltr';
  p: number = 1;
  total: any;
  filtration: any = { page: this.p, limit: 4 };
  colNames: string[] = [];
  status: any = [];
  users: any = [];

  constructor(
    private __apiService: apiService,
    private matDialog: MatDialog,
    private toastr: ToastrService,
    private translate: TranslateService
  ) {
    this.language = localStorage.getItem('language') || 'en';
    translate.use(this.language);
    this.dir = this.language == 'en' ? 'ltr' : 'rtl';
    this.getUsersDataFromObservable();
  }

  ngOnInit(): void {
    this.translateTexts(); // Call translate function in OnInit
    this.retrieveAllTasks();
    this.getUsers();
  }

  translateTexts() {
    this.translate.get('tasks').subscribe((translations: any) => {
      this.colNames = [
        translations.number,
        translations.picture,
        translations.title,
        translations.user,
        translations.deadline,
        translations.status,
        translations.actions,
      ];
      this.status = [
        { name: translations.complete },
        { name: translations.inProgress },
      ];
    });
  }

  getUsers() {
    this.__apiService.getUsersWithObservable();
  }

  getUsersDataFromObservable() {
    this.__apiService.userData$.subscribe((res: any) => {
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

  filterByTitle(val: string) {
    this.filtration['keyword'] = val;
    this.p = 1;
    this.filtration.page = this.p;
    this.retrieveAllTasks();
  }

  filterByUsers(event: any) {
    this.filtration['userId'] = event.target.value;
    this.p = 1;
    this.filtration.page = this.p;
    this.retrieveAllTasks();
  }

  filterByStatus(event: any) {
    this.filtration['status'] = event.target.value;
    this.p = 1;
    this.filtration.page = this.p;
    this.retrieveAllTasks();
  }

  filterByDate(event: any, type: string) {
    this.filtration[type] = moment(event.target.value).format('DD-MM-YYYY');
    this.p = 1;
    this.filtration.page = this.p;
    if (type === 'toDate' && this.filtration['toDate'] !== 'Invalid date') {
      this.retrieveAllTasks();
    }
  }

  changePage(event: any) {
    this.p = event;
    this.filtration.page = this.p;
    this.retrieveAllTasks();
  }

  addTask() {
    const dialogRef = this.matDialog.open(AddTaskComponent, {
      width: '900px',
      disableClose: true,
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result) this.retrieveAllTasks();
    });
  }

  retrieveAllTasks() {
    this.__apiService.getAllTasks(this.filtration).subscribe({
      next: (result: any) => {
        this.dataSource = this.mappingTasks(result.tasks);
        this.total = result.totalItems;
      },
    });
  }

  mappingTasks(data: any[]) {
    let newFormToData = data?.map((item: any) => {
      if (item?.userId?.username && item?.userId?._id) {
        return {
          ...item,
          user: item.userId.username,
          id: item.userId._id,
        };
      } else {
        return { ...item, user: 'Unknown', id: null };
      }
    });

    return newFormToData;
  }

  removeTask(id: any) {
    this.__apiService.deleteTask(id).subscribe({
      next: (result: any) => {
        this.toastr.success(this.translate.instant('tasks.taskDeleted')); // Translation for success message
        this.retrieveAllTasks();
      },
    });
  }

  editTask(ele: any) {
    const dialogRef = this.matDialog.open(AddTaskComponent, {
      width: '900px',
      disableClose: true,
      data: ele,
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result) this.retrieveAllTasks();
    });
  }
}
