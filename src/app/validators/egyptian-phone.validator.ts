import { AbstractControl, ValidationErrors } from '@angular/forms';

// Egyptian phone: starts with 01[0125], 11 digits total
export function egyptianPhoneValidator(control: AbstractControl): ValidationErrors | null {
  const value = control.value as string;
  if (!value) return null;
  return /^01[0125]\d{8}$/.test(value) ? null : { egyptianPhone: 'Must be a valid Egyptian phone' };
}
