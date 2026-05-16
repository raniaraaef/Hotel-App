import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormArray, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { nationalIdValidator } from '../../../validators/national-id.validator';
import { egyptianPhoneValidator } from '../../../validators/egyptian-phone.validator';
import { passwordMatchValidator } from '../../../validators/password-match.validator';

@Component({
  selector: 'app-personal-info',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './personal-info.html',
  styleUrl: './personal-info.css',
})
export class PersonalInfo implements OnInit {
  form!: ReturnType<PersonalInfo['buildForm']>;

  constructor(private fb: FormBuilder, private router: Router) {}

  ngOnInit(): void {
    this.form = this.buildForm();
  }

  private buildForm() {
    return this.fb.group({
      personalInfo: this.fb.group({
        fullName:   ['', [Validators.required, Validators.minLength(3)]],
        email:      ['', [Validators.required, Validators.email]],
        nationalId: ['', [Validators.required, nationalIdValidator]],
        phone:      ['', [Validators.required, egyptianPhoneValidator]],
      }),
      stayInfo: this.fb.group({
        roomType:    ['Standard', Validators.required],
        checkIn:     ['', Validators.required],
        nights:      [1, [Validators.required, Validators.min(1), Validators.max(30)]],
        preferences: this.fb.array([]),
      }),
      credentials: this.fb.group({
        password:        ['', [Validators.required, Validators.minLength(6)]],
        confirmPassword: ['', Validators.required],
      }, { validators: passwordMatchValidator }),
    });
  }

  // Task 5: typed getter — avoids repeating the cast everywhere
  get preferences(): FormArray<FormControl<string>> {
    return this.form.get('stayInfo.preferences') as FormArray<FormControl<string>>;
  }

  addPreference(): void {
    this.preferences.push(this.fb.control('', Validators.required) as FormControl<string>);
  }

  removePreference(i: number): void {
    this.preferences.removeAt(i);
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    const val = this.form.getRawValue();

    // save credentials so the user can login with them
    const key = `${val.credentials.password}`;
    const stored = JSON.parse(localStorage.getItem('hotel_registered_users') || '{}');
    stored[`${val.personalInfo.fullName}/${val.credentials.password}`] = {
      role: 'staff',
      token: `token-${(val.personalInfo.fullName ?? 'user').replace(/\s/g, '').toLowerCase()}`,
    };
    localStorage.setItem('hotel_registered_users', JSON.stringify(stored));

    console.log('Guest Registration:', val);
    this.router.navigate(['/bookings']);
  }

  onReset(): void {
    this.form.reset();
    // clear FormArray on reset
    while (this.preferences.length) {
      this.preferences.removeAt(0);
    }
  }
}
