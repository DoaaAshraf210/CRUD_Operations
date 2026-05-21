import { Injectable } from '@angular/core';
import { VMHttp } from '../Models/vmhttp';
import {
  HttpClient,
  HttpErrorResponse,
  HttpParams,
} from '@angular/common/http';
import {
  BehaviorSubject,
  catchError,
  Observable,
  retry,
  throwError,
} from 'rxjs';
import { environment } from '../../environments/environment';
import { ChangeStatus } from '../Models/changeStatus';

@Injectable({
  providedIn: 'root',
})
export class apiService {
  userData$: any = new BehaviorSubject({});

  constructor(private httpClient: HttpClient) {}

  login(model: VMHttp): Observable<VMHttp> {
    return this.httpClient.post<VMHttp>(
      `${environment.apiUrl}/auth/login`,
      model
    );
  }
  getAllTasks(filter: any) {
    let params = new HttpParams();
    Object.entries(filter).forEach(([key, val]: any) => {
      if (val) params = params.append(key, val);
    });
    return this.httpClient.get(`${environment.apiUrl}/tasks/all-tasks`, {
      params,
    });
  }
  createTask(model: any) {
    return this.httpClient.post(`${environment.apiUrl}/tasks/add-task`, model);
  }
  deleteTask(id: any) {
    return this.httpClient.delete(
      `${environment.apiUrl}/tasks/delete-task/${id}`
    );
  }
  updateTask(ele: any, id: any) {
    return this.httpClient.put(
      `${environment.apiUrl}/tasks/edit-task/${id}`,
      ele
    );
  }
  getAllUser(filter: any) {
    let params = new HttpParams();
    if (filter) {
      Object.entries(filter).forEach(([key, val]: any) => {
        if (val) params = params.append(key, val);
      });
    }
    return this.httpClient.get(`${environment.apiUrl}/auth/users`, {
      params,
    });
  }
  userStatus(model: ChangeStatus) {
    return this.httpClient.put(`${environment.apiUrl}/auth/user-status`, model);
  }
  deleteUser(id: string) {
    return this.httpClient.delete(`${environment.apiUrl}/auth/user/${id}`);
  }

  getUsersWithObservable(model?: any) {
    this.getAllUser(model).subscribe((res: any) => {
      this.userData$.next({
        data: res.users,
        total: res.totalItem,
      });
    });
  }
}
