import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { apiService } from '../../Services/api.service';
import { ToastrService } from 'ngx-toastr';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import moment from 'moment';

@Component({
  selector: 'app-details',
  templateUrl: './details.component.html',
  styleUrls: ['./details.component.css'],
  imports: [TranslateModule],
})
export class DetailsComponent implements OnInit {
  taskID: any;
  taskDetails: any;

  constructor(
    private _ActivatedRoute: ActivatedRoute,
    private _apiService: apiService,
    private router: Router,
    private toastr: ToastrService,
    private translate: TranslateService
  ) {}

  ngOnInit(): void {
    this._ActivatedRoute.paramMap.subscribe((param) => {
      this.taskID = param.get('id');
      this.getTaskDetails();
    });
  }

  getTaskDetails() {
    this._apiService.taskDetails(this.taskID).subscribe((res: any) => {
      this.taskDetails = res['tasks'];
    });
  }

  prepareFormData(val: any) {
    return moment(val).format('DD/MM/YYYY');
  }

  complete() {
    let model: any = {
      id: this.taskID,
    };

    this._apiService.completeTask(model).subscribe({
      next: (value) => {
        this.router.navigate(['/tasks']);
        this.translate
          .get(['taskCompleted', 'toastrSuccess'])
          .subscribe((translations: any) => {
            const taskCompletedMessage = translations['taskCompleted'];
            const toastrTitle = translations['toastrSuccess'];

            // Display the Toastr notification
            this.toastr.success(taskCompletedMessage, toastrTitle);
          });
      },
    });
  }
}
