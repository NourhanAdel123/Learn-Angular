import { Component } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { CommonModule, JsonPipe } from '@angular/common';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, JsonPipe, CommonModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  userRegisterForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.userRegisterForm = fb.group({
      name: ['', [Validators.required]],
      email: [''],
      password: [''],
      address: fb.group({
        city: [''],
        street: [''],
      }),
      phoneNums: fb.array([new FormControl()]),
    });
  }

  get name() {
    return this.userRegisterForm.get('name');
  }

  get phones(): FormArray {
    return this.userRegisterForm.get('phoneNums') as FormArray;
  }

  addNewPhone() {
    this.phones.push(new FormControl(''));
  }
  removePhone(index: number) {
    this.phones.removeAt(index);
  }
}
