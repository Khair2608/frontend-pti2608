
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  PtiService,
  PTIRecord,
  PTICreate
} from './pti.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html'
})
export class App implements OnInit {

  records: PTIRecord[] = [];

  truckNum = '';
  driverName = '';
  date = new Date().toISOString().split('T')[0];

  search = '';
  editingId: string | null = null;

  loading = false;
  errorMessage = '';

  constructor(private ptiService: PtiService) {}

  // Fetch records when website opens
  ngOnInit() {
    this.loadRecords();
  }
  
cancelEdit() {
  this.editingId = null;
  this.loadRecords();
}


  // GET records from MongoDB
  loadRecords() {
    this.loading = true;
    this.errorMessage = '';

    this.ptiService.getRecords().subscribe({
      next: (data) => {
        this.records = data.map(record => ({
          ...record,
          date: record.date
  ? record.date.split('T')[0]
  : ''
        }));

        this.loading = false;
      },
      error: (error) => {
        console.error('Fetch error:', error);
        this.errorMessage = 'Unable to load PTI records.';
        this.loading = false;
      }
    });
  }

  // POST - Add new record
  addRecord() {
    if (
      !this.truckNum.trim() ||
      !this.driverName.trim() ||
      !this.date
    ) {
      return;
    }

    const newRecord: PTICreate = {
      truckNum: this.truckNum.trim(),
      driverName: this.driverName.trim(),
      date: this.date
    };

    this.ptiService.addRecord(newRecord).subscribe({
      next: () => {
        this.loadRecords();
        this.resetForm();
      },
      error: (error) => {
        console.error('Create error:', error);
        alert('Failed to create PTI record.');
      }
    });
  }

  // Start editing
  editRecord(record: PTIRecord) {
    this.editingId = record.id;
  }

  // PUT - Update existing record
  updateRecord() {
    if (!this.editingId) return;

    const record = this.records.find(
      r => r.id === this.editingId
    );

    if (!record) return;

    const updatedRecord: PTICreate = {
      truckNum: record.truckNum.trim(),
      driverName: record.driverName.trim(),
      date: record.date
    };

    if (
      !updatedRecord.truckNum ||
      !updatedRecord.driverName ||
      !updatedRecord.date
    ) {
      alert('All fields are required.');
      return;
    }

    this.ptiService.updateRecord(
      this.editingId,
      updatedRecord
    ).subscribe({
      next: () => {
        this.editingId = null;
        this.loadRecords();
      },
      error: (error) => {
        console.error('Update error:', error);
        alert('Failed to update PTI record.');
      }
    });
  }

  // DELETE - Remove record
  deleteRecord(id: string) {
    if (!confirm('Delete this PTI record?')) return;

    this.ptiService.deleteRecord(id).subscribe({
      next: () => {
        this.records = this.records.filter(
          record => record.id !== id
        );
      },
      error: (error) => {
        console.error('Delete error:', error);
        alert('Failed to delete PTI record.');
      }
    });
  }

  // Reset form
  resetForm() {
    this.truckNum = '';
    this.driverName = '';
    this.date = new Date().toISOString().split('T')[0];
  }

  // Search
  get filteredRecords() {
    const term = this.search.toLowerCase();

    return this.records.filter(record =>
      record.truckNum.toLowerCase().includes(term) ||
      record.driverName.toLowerCase().includes(term)
    );
  }

  // Statistics
  get totalTrucks() {
    return new Set(
      this.records.map(r => r.truckNum)
    ).size;
  }

  get totalDrivers() {
    return new Set(
      this.records.map(r => r.driverName)
    ).size;
  }
}
