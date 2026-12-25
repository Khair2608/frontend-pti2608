
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface PTIRecord {
  id: string;
  truckNum: string;
  driverName: string;
  date: string;
}

export interface PTICreate {
  truckNum: string;
  driverName: string;
  date: string;
}

@Injectable({
  providedIn: 'root'
})
export class PtiService {

  private apiUrl = 'https://backend-pti.onrender.com/api/pti';

  constructor(private http: HttpClient) {}

  // GET: Fetch all records
  getRecords(): Observable<PTIRecord[]> {
    return this.http.get<PTIRecord[]>(this.apiUrl);
  }

  // POST: Create record
  addRecord(data: PTICreate): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }

  // PUT: Update record
  updateRecord(id: string, data: PTICreate): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, data);
  }

  // DELETE: Remove record
  deleteRecord(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
