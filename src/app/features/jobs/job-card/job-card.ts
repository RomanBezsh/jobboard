import { Component, input, signal } from '@angular/core';
import { SignalFormControl } from '@angular/forms/signals/compat';
import { Job } from '../../../core/models/job';
import { NgOptimizedImage } from '@angular/common';

@Component({
  imports: [NgOptimizedImage],
  selector: 'app-job-card',
  styleUrl: './job-card.css',
  templateUrl: './job-card.html',
})
export class JobCard {
  job = input.required<Job>();
}
