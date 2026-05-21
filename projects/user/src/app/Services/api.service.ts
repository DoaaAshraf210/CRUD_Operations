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
import { Login } from '../Models/login';

@Injectable({
  providedIn: 'root',
})
export class apiService {
  constructor(private httpClient: HttpClient) {}
  createAccount(model: VMHttp): Observable<VMHttp> {
    return this.httpClient.post<VMHttp>(
      `${environment.apiUrl}/auth/createAccount`,
      model
    );
  }
  signIn(model: Login): Observable<VMHttp> {
    return this.httpClient.post<VMHttp>(
      `${environment.apiUrl}/auth/login`,
      model
    );
  }
  getUserTasks(userId: string, UserParams: any) {
    let params = new HttpParams();
    Object.entries(UserParams).forEach(([key, val]: any) => {
      if (val) params = params.append(key, val);
    });
    return this.httpClient.get<VMHttp>(
      `${environment.apiUrl}/tasks/user-tasks/${userId}`,
      { params }
    );
  }
  completeTask(model: any) {
    return this.httpClient.put(`${environment.apiUrl}/tasks/complete`, model);
  }
  taskDetails(id: any) {
    return this.httpClient.get(`${environment.apiUrl}/tasks/task/${id}`);
  }
}
