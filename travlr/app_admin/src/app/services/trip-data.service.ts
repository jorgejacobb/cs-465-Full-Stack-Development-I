import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Trip } from '../models/trips';

@Injectable({
  providedIn: 'root'
})
export class TripDataService {

  constructor(private http: HttpClient) { }

  url = 'http://localhost:3000/api/trips';

  getTrips(): Observable<Trip[]> {
    return this.http.get<Trip[]>(this.url);
  }

  getTrip(tripCode: string): Observable<Trip> {
    return this.http.get<Trip>(`${this.url}/${tripCode}`);
  }

  addTrip(formData: Trip): Observable<Trip> {
    const body = new URLSearchParams();

    Object.entries(formData).forEach(([key, value]) => {
      body.set(key, String(value));
    });

    return this.http.post<Trip>(this.url, body.toString(), {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
    });
  }

  updateTrip(formData: Trip): Observable<Trip> {
    const body = new URLSearchParams();

    Object.entries(formData).forEach(([key, value]) => {
      body.set(key, String(value));
    });

    return this.http.put<Trip>(
      `${this.url}/${formData.code}`,
      body.toString(),
      {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
      }
    );
  }
}
