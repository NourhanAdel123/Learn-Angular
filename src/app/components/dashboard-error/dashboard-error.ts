import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-dashboard-error',
  imports: [RouterLink, TranslatePipe],
  templateUrl: './dashboard-error.html',
  styleUrl: './dashboard-error.css',
})
export class DashboardError {}
