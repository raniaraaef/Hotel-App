import { AbstractControl, ValidationErrors } from '@angular/forms';

// National ID must be exactly 14 digits
export function nationalIdValidator(control: AbstractControl): ValidationErrors | null {
  const value = control.value as string;
  if (!value) return null;
  return /^\d{14}$/.test(value) ? null : { nationalId: 'Must be exactly 14 digits' };
}
