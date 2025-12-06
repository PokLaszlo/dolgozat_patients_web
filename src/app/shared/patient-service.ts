import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root',
})

export class PatientService {

  constructor(private http: HttpClient) {}
  
  url = 'http://localhost:8000/api/patients';
  
  getPatients$() {
    return this.http.get(this.url);
  }
  createPatient$(patient:any) {
    return this.http.post(this.url, patient);
  }
  updatePatient$( patient:any) {
    return this.http.put(this.url + '/' + patient.id, patient);
  }
  deletePatient$(id:any) {
    return this.http.delete(this.url + '/' + id);
  }

}
