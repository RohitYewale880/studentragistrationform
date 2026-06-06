import { Component, ElementRef, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'studentragistrationform';
  @ViewChild('button') button!: ElementRef
  @ViewChild('studentForm') studentForm!: NgForm

  data: boolean = true

  onSubmit() {
    if (this.studentForm.invalid) {
      return this.studentForm.control.markAllAsTouched()
    }

    this.studentForm.reset()
    this.data = true
  }

  ontermscheck(eve: Event) {
    const isChecked = (eve.target as HTMLInputElement).checked;
    if (isChecked) {
      this.data = false
    } else {
      this.data = true
    }
  }
}


