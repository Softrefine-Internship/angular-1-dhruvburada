import { Component, Input, Output, EventEmitter } from '@angular/core';
import { User } from '../User.model';

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.scss']
})
export class CardComponent {
  @Input({ required: true }) user!: User;
  @Output() onEdit = new EventEmitter();
  onEditClick() {
    this.onEdit.emit();
  }
}
