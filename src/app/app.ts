import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PTIRecord } from './pti.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html'
})
export class App implements OnInit {

  records: PTIRecord[] = [];

  truckNumber = '';
  driverName = '';
  date = new Date().toISOString().split('T')[0];

  search = '';
  editingId: number | null = null;

  
  ngOnInit() {
    const saved = localStorage.getItem('pti-records');

    this.records = saved ? JSON.parse(saved) : [
      {
        id: 1,
        truckNumber: '01-123 ABC',
        driverName: 'John Smith',
        date: this.date
      },
      {
        id: 2,
        truckNumber: '01-456 DEF',
        driverName: 'Michael',
        date: this.date
      }
    ];
  }

  save() {
    localStorage.setItem(
      'pti-records',
      JSON.stringify(this.records)
    );
  }

  addRecord() {
    if (!this.truckNumber.trim() ||
        !this.driverName.trim() ||
        !this.date) return;

    this.records.push({
      id: Date.now(),
      truckNum: this.truckNumber.trim(),
      driverName: this.driverName.trim(),
      date: this.date
    });

    this.save();
    this.resetForm();
  }

  editRecord(record: PTIRecord) {
    this.editingId = record.id;
  }

  updateRecord() {
    this.save();
    this.editingId = null;
  }

  deleteRecord(id: number) {
    if (!confirm('Delete this PTI record?')) return;

    this.records = this.records.filter(
      record => record.id !== id
    );

    this.save();
  }

  resetForm() {
    this.truckNumber = '';
    this.driverName = '';
    this.date = new Date().toISOString().split('T')[0];
  }

  get filteredRecords() {
    const term = this.search.toLowerCase();

    return this.records.filter(record =>
      record.truckNum.toLowerCase().includes(term) ||
      record.driverName.toLowerCase().includes(term)
    );
  }

  get totalTrucks() {
    return new Set(this.records.map(r => r.truckNum)).size;
  }

  get totalDrivers() {
    return new Set(this.records.map(r => r.driverName)).size;
  }
}