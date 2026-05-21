import { Component, OnInit } from '@angular/core';
import { apiService } from '../../Services/api.service';
import { jwtDecode } from 'jwt-decode';
import { CommonModule, JsonPipe, NgFor } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { RouterLink } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-tasks',
  imports: [CommonModule, RouterLink, TranslateModule],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css',
})
export class TasksComponent implements OnInit {
  userData: any;
  dataSource: any = [];
  selectedStatus: string = 'In-Progress';
  constructor(
    private _apiService: apiService,
    private toastr: ToastrService,
    private translate: TranslateService
  ) {}
  ngOnInit(): void {
    this.getUserData();
    this.getAllTasks();
  }

  getUserData() {
    let userToken = JSON.stringify(localStorage.getItem('user_token'));
    // this.userData = JSON.parse(window.atob(userToken?.split('.')[1]));
    if (userToken) this.userData = jwtDecode(userToken);
  }
  getAllTasks() {
    let params = {
      page: 1,
      limit: 10,
      status: this.selectedStatus,
    };

    this._apiService.getUserTasks(this.userData.userId, params).subscribe({
      next: (res) => {
        this.dataSource = res['tasks'];
      },
      error: (err) => {
        this.dataSource = [];
      },
    });
  }
  complete(ele: any) {
    let model: any = {
      id: ele._id,
    };
    this._apiService.completeTask(model).subscribe({
      next: (value) => {
        this.getAllTasks();
        this.toastr.success('Tasked Completed Successfully', 'Success');
      },
    });
  }
}
