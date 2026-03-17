import { Component, OnInit } from '@angular/core';
import { SHARED_IMPORTS } from '../../shared/shared.imports';
import { Router } from '@angular/router';
import { UsuariosService } from '../../services/usuarios-service';

@Component({
  selector: 'app-registro-screen',
  imports: [
    ...SHARED_IMPORTS
  ],
  templateUrl: './registro-screen.html',
  styleUrl: './registro-screen.scss',
})
export class RegistroScreen implements OnInit {

  /* =========================
     Estado
     ========================= */
  public user: any = {};
  public errors: any = {};
  public isLoading = false;

  /* Password */
  public hide_1 = true;
  public inputType_1: 'password' | 'text' = 'password';

  /* Edades */
  public edades: Array<{ value: number }> = [];
  public estados: Array<{ value: string }> = [];
  public grados: Array<{ value: string }> = [];


  constructor(
  private readonly router: Router,
  private usuariosService: UsuariosService
  ) {}

  ngOnInit(): void {
    // Initialization logic here
    //Vincular el esquema de usuario del servicio para inicializar el objeto user con las propiedades necesarias para el formulario de registro.
    // Esto asegura que el objeto user tenga la estructura correcta y facilita la validación posterior.
    this.user = this.usuariosService.esquemaUser();

    // Se inia el array de edades para el select del formulario de registro.
    this.llenarArrayEdades();

    // Se inia el array de estados para el select del formulario de registro.
    this.llenarArrayEstados();

    // Se inia el array de grados para el select del formulario de registro.
    this.llenarArrayGrados();
  }

  private llenarArrayEdades(): void {
    // Igual a su lógica original (18..80)
    this.edades = Array.from({ length: 63 }, (_, i) => ({ value: i + 18 }));
  }

  private llenarArrayEstados(): void {
    // Lógica para llenar el array de estados
    this.estados = [
      { value: 'Aguascalientes' },
      { value: 'Baja California' },
      { value: 'Baja California Sur' },
      { value: 'Campeche' },
      { value: 'Chiapas' },
      { value: 'Chihuahua' },
      { value: 'Coahuila' },
      { value: 'Colima' },
      { value: 'Durango' },
      { value: 'Guanajuato' },
      { value: 'Guerrero' },
      { value: 'Hidalgo' },
      { value: 'Jalisco' },
      { value: 'México' },
      { value: 'Michoacán' },
      { value: 'Morelos' },
      { value: 'Nayarit' },
      { value: 'Nuevo León' },
      { value: 'Oaxaca' },
      { value: 'Puebla' },
      { value: 'Querétaro' },
      { value: ' Quintana Roo' },
      { value: 'San Luis Potosí' },
      { value: 'Sinaloa' },
      { value: 'Sonora' },
      { value: 'Tabasco' },
      { value: 'Tamaulipas' },
      { value: 'Tlaxcala' },
      { value: 'Veracruz' },
      { value: 'Yucatán' },
      { value: 'Zacatecas' }
    ];
  }

  private llenarArrayGrados(): void {
    // Lógica para llenar el array de grados
    this.grados = [
      { value: 'Preparatoria' },
      { value: 'Licenciatura' },
      { value: 'Maestría' },
      { value: 'Doctorado' },
    ];
  }

  public terminosCondiciones(): void {
    // Aquí puede abrir modal / navegar / etc.
    alert('Aquí se mostrarán los Términos y Condiciones.');
  }

  public registrar(): void {
    // Lógica de registro aquí
    if (this.isLoading) return;

    // 1) Validación centralizada en UsuariosService
    this.errors = this.usuariosService.validarUsuario(this.user);

    // 2) Sin jQuery: si hay errores, se detiene
    if (Object.keys(this.errors).length > 0) return;

    // 3) Registro
    this.isLoading = true;

    //TODO: Aquí se llamaría al método de registro del servicio, pasando el objeto user.
    //TODO: Luego, se manejaría la respuesta (éxito o error) para mostrar mensajes al usuario o navegar a otra pantalla.

  }

  public goLogin(): void {
    this.router.navigate(['']); // ajuste según su app
  }

  public showPassword(): void {
    this.hide_1 = !this.hide_1;
    this.inputType_1 = this.hide_1 ? 'password' : 'text';
  }

}
