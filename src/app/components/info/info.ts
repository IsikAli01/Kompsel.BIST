import { Component, input } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-info',
  templateUrl: './info.html',
  styleUrl: './info.scss'
})
export class Info {
  info = input();
}
