import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';
import { Router } from '@angular/router';

import { TripDataService } from '../services/trip-data';
import { Trip } from '../models/trip';

@Component({
  selector: 'app-edit-trip',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './edit-trip.html',
  styleUrl: './edit-trip.css'
})
export class EditTrip implements OnInit {

  editForm!: FormGroup;
  submitted = false;

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private tripDataService: TripDataService
  ) {}

  ngOnInit(): void {
    const tripCode = localStorage.getItem('tripCode');

    if (!tripCode) {
      alert('No trip code found.');
      this.router.navigate(['/']);
      return;
    }

    this.editForm = this.formBuilder.group({
      _id: [],
      code: [tripCode, Validators.required],
      name: ['', Validators.required],
      length: ['', Validators.required],
      start: ['', Validators.required],
      resort: ['', Validators.required],
      perPerson: ['', Validators.required],
      image: ['', Validators.required],
      description: ['', Validators.required]
    });

    this.tripDataService.getTrip(tripCode).subscribe({
      next: (value: Trip[] | any) => {
        const trip: Trip = Array.isArray(value) ? value[0] : value;
        if (!trip) {
          alert('Trip not found.');
          this.router.navigate(['/']);
          return;
        }
        this.editForm.patchValue(trip);
        console.log('Trip loaded for edit:', trip);
      },
      error: (err) => {
        console.log('Error retrieving trip:', err);
      }
    });
  }

  get f() {
    return this.editForm.controls;
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.editForm.invalid) {
      return;
    }

    const updatedTrip: Trip = this.editForm.value;

    this.tripDataService.updateTrip(updatedTrip).subscribe({
      next: (value) => {
        console.log('Trip updated:', value);
        this.router.navigate(['/']);
      },
      error: (err) => {
        console.log('Error updating trip:', err);
      }
    });
  }
}

