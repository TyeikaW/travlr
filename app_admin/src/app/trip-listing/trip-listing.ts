import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TripCardComponent } from '../trip-card/trip-card';
import { Trip } from '../models/trip';
import { TripDataService } from '../services/trip-data';

@Component({
  selector: 'app-trip-listing',
  standalone: true,
  imports: [CommonModule, TripCardComponent],
  templateUrl: './trip-listing.html',
  styleUrl: './trip-listing.css',
  providers: [TripDataService]
})
export class TripListingComponent implements OnInit {

  trips: Trip[] = [];
  message = '';

  constructor(private tripDataService: TripDataService) {
    console.log('TripListing constructor');
  }

  private loadTrips(): void {
    this.tripDataService.getTrips().subscribe({
      next: (value: Trip[]) => {
        console.log('Trips from API:', value);
        this.trips = value;

        if (value.length > 0) {
          this.message = 'There are ' + value.length + ' trips available.';
        } else {
          this.message = 'There were no trips retrieved from the database.';
        }
        console.log(this.message);
      },
      error: (error: any) => {
        console.log('Error loading trips: ', error);
        this.message = 'Error loading trips: ' + error.message;
      }
    });
  }

  ngOnInit(): void {
    console.log('TripListing ngOnInit');
    this.loadTrips();
  }
}
