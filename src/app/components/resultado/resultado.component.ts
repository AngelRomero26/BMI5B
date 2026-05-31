import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
@Component({
  selector: 'app-arb-resultado-resultado',
  templateUrl: './resultado.component.html',
  styleUrls: ['./resultado.component.css']
})
export class ResultadoComponent implements OnInit {
  bmi: number;
  resultado: string;
  interpretacion: string;

  sexo: string; 
  edad: number; 


  constructor(private router: ActivatedRoute) { 

    this.resultado ='';
    this.interpretacion ='';

    this.bmi = +router.snapshot.paramMap.get('valor')!;

    this.sexo = router.snapshot.paramMap.get('sexo')!;
    this.edad = +router.snapshot.paramMap.get('edad')!;
    console.log(this.bmi);
  }

  ngOnInit(): void {
    this.getResultado();
  }

  getResultado():void{
    if (this.sexo === 'Femenino') {
      // Clasificación para mujeres menores de 18 años
      if (this.edad < 18) {
        if (this.bmi >= 24) {
            this.resultado = 'Exceso de peso';
            this.interpretacion = 'Tienes un peso superior al normal. Mantén una alimentación equilibrada y haz ejercicio regularmente.';
        } else if (this.bmi >= 17) {
            this.resultado = 'Normal';
            this.interpretacion = 'Tu peso está dentro del rango saludable. ¡Sigue así!';
        } else {
            this.resultado = 'Bajo de peso';
            this.interpretacion = 'Tu peso es inferior al recomendado. Consulta con un especialista para mejorar tu nutrición.';
        }
    } else {
    // Clasificación para mujeres adultas 
      if (this.bmi >= 25) {
          this.resultado = 'Exceso de peso';
          this.interpretacion = 'Tienes un peso superior al normal. Mantén una alimentación equilibrada y haz ejercicio regularmente.';
      } else if (this.bmi >= 18.5) {
          this.resultado = 'Normal';
          this.interpretacion = 'Tu peso está dentro del rango saludable. ¡Sigue así!';
      } else {
          this.resultado = 'Bajo de peso';
          this.interpretacion = 'Tienes un peso inferior al normal. Incrementa tu ingesta de proteínas y calorías saludables.';
      }
    }
  } else {
  // Clasificación para hombres menores de 18 años
      if (this.edad < 18) {
        if (this.bmi >= 25) {
            this.resultado = 'Exceso de peso';
            this.interpretacion = 'Tienes un peso superior al normal. Mantén una alimentación equilibrada y haz ejercicio regularmente.';
        } else if (this.bmi >= 18) {
            this.resultado = 'Normal';
            this.interpretacion = 'Tu peso está dentro del rango saludable. ¡Sigue así!';
        } else {
            this.resultado = 'Bajo peso';
            this.interpretacion = 'Tu peso es inferior al recomendado. Consulta con un especialista en nutrición.';
        }
      } else {
      // Clasificación para hombres adultos 
        if (this.bmi >= 26) {
            this.resultado = 'Exceso de peso';
            this.interpretacion = 'Tienes un peso superior al normal. Mantén una alimentación equilibrada y haz ejercicio regularmente.';
        } else if (this.bmi >= 19) {
            this.resultado = 'Normal';
            this.interpretacion = 'Tu peso está dentro del rango saludable. ¡Sigue así!';
        } else {
            this.resultado = 'Bajo peso';
            this.interpretacion = 'Tu peso es inferior al normal. Aumenta tu consumo de calorías y proteínas.';
        }
      }
    }
  }
}
