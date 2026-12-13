import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  standalone: false,
  name: 'isArray'
})
export class IsArrayPipe implements PipeTransform {
  constructor() {}

  transform(value) {
    return Array.isArray(value);
  }
}
