import { Component, Input } from '@angular/core';
import { User } from '../User.model';
@Component({
  selector: 'app-modal',
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.scss']
})
export class ModalComponent {
  @Input() user!: User;

}
