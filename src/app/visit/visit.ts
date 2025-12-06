import { Component } from '@angular/core';
import { VisitService } from '../shared/visit-service';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import Swal from 'sweetalert2';
import { PatientService } from '../shared/patient-service';

@Component({
  selector: 'app-visit',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './visit.html',
  styleUrl: './visit.css',
})
export class Visit {

  visit: any;
  visitForm: any;
  showModal = false;
  addMode = true;
  patients:any;

  constructor(
    private v_api: VisitService,
    private builder: FormBuilder,
    private p_api: PatientService
  ) { }

  ngOnInit() {
    this.getVisits();
    this.getPatients();
    this.visitForm = this.builder.group({
      id: [""],
      patientId: [""],
      date: [""],
      diagnosis: [""],
      doctor: [""],
    })
  }

  getVisits() {
    this.v_api.getVisits$().subscribe({
      next: (data: any) => {
        this.visit = data.data;
      },
      error: (err: any) => {
        console.log(err);
      }
    });
  }

  getPatients() {
    this.p_api.getPatients$().subscribe({
      next: (data: any) => {
        this.patients = data.data;
      },
      error: (err: any) => {
        console.log(err);
      }
    });
  }

 startUpdate(patients:any){
    this.addMode = false;
    this.setModal();
    this.visitForm.patchValue(patients);
  }
  Save(){
    if(this.addMode){
      this.createVisit();
    }else{
      this.confirm_Animation_Window(this.visitForm.value.id);
    }
  }
  createVisit(){
    let form=this.builder.group({
      patientId:this.visitForm.value.patientId,
      date:this.visitForm.value.date,
      diagnosis:this.visitForm.value.diagnosis,
      doctor:this.visitForm.value.doctor
    })
    this.v_api.createVisit$(form.value).subscribe({
      next: (data:any) => {
        if(data.success){
          this.animatedWindow("Szép munka","Hozzáadás sikeres","success");
          this.getVisits();
          this.closeModal();
        }else{
          this.animatedWindow("Beviteli Hiba","Hozzáadás sikertelen","error");
        }

      },
      error: (err:any) => {
        console.log(err);
        this.animatedWindow("Szerver oldali Hiba","Hozzáadás sikertelen","error");
      }
    });
  }
  updateVisit(){
    this.v_api.updateVisit$(this.visitForm.value).subscribe({
      next: (data:any) => {
        if(data.success){
          this.animatedWindow("Szép munka","Frissítés sikeres","success");
          this.getVisits();
          this.closeModal();
        }else{
          this.animatedWindow("Beviteli Hiba","Frissítés sikertelen","error");
        } 
      },
      error: (err:any) => {
        console.log(err);
        this.animatedWindow("Szerver oldali Hiba","Frissítés sikertelen","error");
      }
    });
  }

  destroyVisit(id:any){
    this.v_api.deleteVisit$(id).subscribe({
      next: (data:any) => {
        if(data.success){
          this.animatedWindow("Szép munka","Törlés sikeres","success");
          this.getVisits();
        }else{
          this.animatedWindow("Szerver oldali Hiba","Törlés sikertelen","error");
        }
      },
      error: (err:any) => {
        console.log(err);
        this.animatedWindow("Szerver oldali Hiba","Törlés sikertelen","error");
      }
    });
  }
  closeModal(){
    this.showModal = false;
    this.addMode = true;
    this.visitForm.reset();
  }
  setModal(){
    this.showModal = true;
  }
  animatedWindow($title:string="Szép munka!",$text:string="Művelet sikeres!",$icon:any="success"){
    Swal.fire({
      title: $title,
      text: $text,
      icon: $icon,
      timer:1300
    });
  }
  confirm_Animation_Window($id:number){
    Swal.fire({
      title: "Biztos vagy benne?",
      text: "Nem lehet majd visszatérni ebből!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: this.addMode?"Törlés":"Módosítás",
      cancelButtonText: "Mégsem",
    }).then((result) => {
      if (result.isConfirmed) {
        if(this.addMode){
          this.destroyVisit($id)
        }else{
          this.updateVisit();
          this.animatedWindow("Szép munka","Frissítés sikeres","success");
        }
      } else if ( result.dismiss === Swal.DismissReason.cancel) {
        this.animatedWindow("Hiba","Nem sikerült az adott művelet","error");
      }
    });
  }

}
