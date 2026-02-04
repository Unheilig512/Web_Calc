import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'calc';
  result:string = '';

  sum(firstNumber:Number, secondNumber:Number){
     this.result = (Number(firstNumber) + Number(secondNumber)).toString();
  }
  subtract(firstNumber:Number, secondNumber:Number){
    this.result = (Number(firstNumber) - Number(secondNumber)).toString();
  }
  multiply(firstNumber:Number, secondNumber:Number){
    this.result = (Number(firstNumber) * Number(secondNumber)).toString();
  }
  divide(firstNumber:Number, secondNumber:Number){
    this.result = (Number(firstNumber) / Number(secondNumber)).toString();
  }
}
