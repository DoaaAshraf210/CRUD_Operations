import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { apiService } from '../../Services/api.service';
import { ToastrService } from 'ngx-toastr';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-users',
  imports: [CommonModule, TranslateModule],
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css'],
})
export class UsersComponent implements OnInit {
  dataSource: any = [];
  filtration: any = {};
  colNames: string[] = [];

  constructor(
    private _apiService: apiService,
    private toastr: ToastrService,
    private translate: TranslateService
  ) {
    // Initialize column names dynamically based on translations
    this.setColNames();
    this.getUsersDataFromObservable();
  }

  ngOnInit(): void {
    this.getUsers();
  }

  setColNames() {
    // Using translate.instant() to fetch translated column names dynamically
    this.colNames = [
      this.translate.instant('USER_NO'),
      this.translate.instant('USER_NAME'),
      this.translate.instant('USER_EMAIL'),
      this.translate.instant('USER_TASKS'),
      this.translate.instant('USER_EDIT'),
    ];
  }

  getUsers() {
    let params = {
      page: 1,
      limit: 10,
      name: '',
    };
    this._apiService.getUsersWithObservable(params);
  }

  getUsersDataFromObservable() {
    this._apiService.userData$.subscribe((res: any) => {
      this.dataSource = res.data;
    });
  }

  changeStatus(id: string, status: string, index: number) {
    let model = {
      id,
      status,
    };
    if (this.dataSource[index].assignedTasks > 0) {
      const errorMessage = this.translate.instant('ERROR_TASK_UNCOMPLETED');
      this.toastr.error(errorMessage);
    } else {
      this._apiService.userStatus(model).subscribe((res) => {
        const successMessage = this.translate.instant('SUCCESS_STATUS_UPDATED');
        this.toastr.success(successMessage);
        this.getUsers();
      });
    }
  }

  deleteUser(id: string, index: number) {
    if (this.dataSource[index].assignedTasks > 0) {
      const errorMessage = this.translate.instant(
        'ERROR_USER_DELETE_UNCOMPLETED_TASK'
      );
      this.toastr.error(errorMessage);
    } else {
      this._apiService.deleteUser(id).subscribe((res) => {
        const successMessage = this.translate.instant('SUCCESS_USER_DELETED');
        this.toastr.success(successMessage);
        this.getUsers();
      });
    }
  }

  filterByUserName(val: string) {
    this.filtration['keyword'] = val;
    let params = {
      page: 1,
      limit: 10,
      name: val,
    };
    this._apiService.getUsersWithObservable(params);

    this.getUsersDataFromObservable();
  }
}
