import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root',
})
export class VisitService {
  constructor(private http: HttpClient) {}

  url = 'http://localhost:8000/api/visits';

  getVisits$() {
    return this.http.get(this.url);
  }

  createVisit$(visit: any) {
    return this.http.post(this.url, visit);
  }

  updateVisit$(visit: any) {
    return this.http.put(this.url + '/' + visit.id, visit);
  }

  deleteVisit$(id: any) {
    return this.http.delete(this.url + '/' + id);
  }
}
