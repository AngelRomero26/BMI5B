import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-arb-resultado-inicio',
  templateUrl: './inicio.component.html',
  styleUrls: ['./inicio.component.css']
})
export class InicioComponent implements OnInit {
  edad=25;
  peso=60;
  altura=170;
  sexo='Masculino';

  constructor(private router: Router) { }

  ngOnInit(): void {
  }

  pruebas():void{
    console.log(this.altura)

  }

  cambiarAltura(event:any):void{
    //console.log(event.target.value);
    this.altura = event.target.value;
  }

  masculino() :void{
    this.sexo = 'Masculino';
  }
  
  femenino() :void{
    this.sexo = 'Femenino';
  }

  calcularBMI():void{
    //vamos a realizar los calculos
    const BMI = this.peso /Math.pow(this.altura/100,2);
    console.log(BMI.toFixed(1));

    this.router.navigate(['/resultado', BMI.toFixed(1)]);
  }
}
