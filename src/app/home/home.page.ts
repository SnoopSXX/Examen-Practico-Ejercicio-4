import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage implements OnInit {

  eventoForm!: FormGroup;
  fechaMinima: string = '';

  constructor(private fb: FormBuilder) { }

  ngOnInit() {
    this.obtenerFechaActual();
    this.inicializarFormulario();
  }

  // Define la fecha mínima para el control nativo del calendario (formato YYYY-MM-DD)//
  obtenerFechaActual() {
    const hoy = new Date();
    const year = hoy.getFullYear();
    const month = String(hoy.getMonth() + 1).padStart(2, '0');
    const day = String(hoy.getDate()).padStart(2, '0');
    this.fechaMinima = `${year}-${month}-${day}`;
  }

  inicializarFormulario() {
    this.eventoForm = this.fb.group({
      nombre: ['', [Validators.required]],
      lugar: ['', [Validators.required, Validators.minLength(5)]],
      fecha: ['', [Validators.required, this.validarFechaActual]],
      capacidad: ['', [Validators.required, Validators.min(11)]] // Mayor a 10 significa mínimo 11
    });
  }

  //Validador personalizado para comprobar que la fecha no sea menor a hoy//
  validarFechaActual(control: AbstractControl): ValidationErrors | null {
    if (!control.value) return null;

    const fechaSeleccionada = new Date(control.value);
    const hoy = new Date();
    
  //Reseteamos las horas para comparar solo las fechas completas//
    hoy.setHours(0, 0, 0, 0);
    fechaSeleccionada.setHours(0, 0, 0, 0);

    //Si la fecha es anterior a hoy, devolvemos el error//
    return fechaSeleccionada < hoy ? { fechaInvalida: true } : null;
  }

  //Método que se ejecuta al enviar el formulario//
  crearEvento() {
    if (this.eventoForm.valid) {
      console.log('¡Formulario Válido! Datos del Evento:', this.eventoForm.value);
    } else {
      console.log('El formulario contiene errores.');
    }
  }

}

