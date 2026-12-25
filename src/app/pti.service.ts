
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface PTIRecord {
  id: string;
  truckNum: string;
  driverName: string;
  date: string;
}

export type PTICreate = Omit<PTIRecord, 'id'>;

@Injectable({
  providedIn: 'root'
})
export class PtiService {

  private apiUrl = 'https://backend-pti.onrender.com/pti';

  constructor(private http: HttpClient) {}

  // GET
  getRecords(): Observable<PTIRecord[]> {
    return this.http.get<any[]>(this.apiUrl).pipe(
      map(records => records.map(record => ({
        id: record._id,
        truckNum: record.truckNum,
        driverName: record.driverName,
        date: record.date
      })))
    );
  }

  // POST
  addRecord(record: PTICreate): Observable<PTIRecord> {
    return this.http.post<PTIRecord>(
      this.apiUrl,
      record
    );
  }

  // PUT
  updateRecord(
    id: string,
    record: PTICreate
  ): Observable<PTIRecord> {
    return this.http.put<PTIRecord>(
      `${this.apiUrl}/${id}`,
      record
    );
  }

  // DELETE
  deleteRecord(id: string): Observable<PTIRecord> {
    return this.http.delete<PTIRecord>(
      `${this.apiUrl}/${id}`
    );
  }
}
