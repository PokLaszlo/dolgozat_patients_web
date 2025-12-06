import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { PatientService } from '../shared/patient-service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-patient',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './patient.html',
  styleUrl: './patient.css',
})
export class Patient {
  patients:any
  patientForm:any
  showModal = false
  addMode = true

  constructor(
    private builder: FormBuilder,
    private p_api: PatientService
  ) {}

  ngOnInit() {
    this.getPatients();
    this.patientForm = this.builder.group({
      id:"",
      name:"",
      birthDate:"",
      socialNumber:"",
      phone:"",
    })
  }
  getPatients(){
    this.p_api.getPatients$().subscribe({
      next: (data:any) => {
        this.patients = data.data;
      },
      error: (err:any) => {
        console.log(err);
      }
    });
  }
  startUpdate(patients:any){
    this.addMode = false;
    this.setModal();
    this.patientForm.patchValue(patients);
  }
  Save(){
    if(this.addMode){
      this.createPatient();
    }else{
      this.confirm_Animation_Window(this.patientForm.value.id);
    }
  }
  createPatient(){
    let form=this.builder.group({
      name:this.patientForm.value.name,
      birthDate:this.patientForm.value.birthDate,
      socialNumber:this.patientForm.value.socialNumber,
      phone:this.patientForm.value.phone
    })
    this.p_api.createPatient$(form.value).subscribe({
      next: (data:any) => {
        if(data.success){
          this.animatedWindow("Szép munka","Hozzáadás sikeres","success");
          this.getPatients();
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
  updatePatient(){
    this.p_api.updatePatient$(this.patientForm.value).subscribe({
      next: (data:any) => {
        if(data.success){
          this.animatedWindow("Szép munka","Frissítés sikeres","success");
          this.getPatients();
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

  destroyPatient(id:any){
    this.p_api.deletePatient$(id).subscribe({
      next: (data:any) => {
        if(data.success){
          this.animatedWindow("Szép munka","Törlés sikeres","success");
          this.getPatients();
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
    this.patientForm.reset();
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
          this.destroyPatient($id)
        }else{
          this.updatePatient();
          this.animatedWindow("Szép munka","Frissítés sikeres","success");
        }
      } else if ( result.dismiss === Swal.DismissReason.cancel) {
        this.animatedWindow("Hiba","Nem sikerült az adott művelet","error");
      }
    });
  }
}
