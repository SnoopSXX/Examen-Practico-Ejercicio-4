import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})
export class HomePage implements OnInit {

  eventoForm!: FormGroup;
  fechaMinima: string = '';

  constructor(private fb: FormBuilder) { }

  ngOnInit() {
    this.obtenerFechaActual();
    this.inicializarFormulario();
  }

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
      capacidad: ['', [Validators.required, Validators.min(11)]]
    });
  }

  validarFechaActual(control: AbstractControl): ValidationErrors | null {
    if (!control.value) return null;
    const fechaSeleccionada = new Date(control.value);
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    fechaSeleccionada.setHours(0, 0, 0, 0);
    return fechaSeleccionada < hoy ? { fechaInvalida: true } : null;
  }

  crearEvento() {
    if (this.eventoForm.valid) {
      console.log('¡Formulario Válido! Datos del Evento:', this.eventoForm.value);
    } else {
      console.log('El formulario contiene errores.');
    }
  }
}