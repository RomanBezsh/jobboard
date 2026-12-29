import { Component, signal } from '@angular/core';
import { Job } from '../../../core/models/job';
import { MOCK_JOBS } from '../data/mock-jobs';
import { JobCard } from '../job-card/job-card';

@Component({
  imports: [JobCard],
  selector: 'app-jobs-page',
  styleUrl: './jobs-page.css',
  templateUrl: './jobs-page.html',
})
export class JobsPage {
  jobs = signal<Job[]>(MOCK_JOBS);
}
