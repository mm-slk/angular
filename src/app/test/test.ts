import { Component } from '@angular/core';

@Component({
  selector: 'app-test',
  imports: [],
  templateUrl: './test.html',
  styleUrl: './test.css'
})
export class Test {

  click1() {
    console.log("Button 1 clicked");
  }

  click2() {
    console.log("Button 2 clicked");
  }

}
