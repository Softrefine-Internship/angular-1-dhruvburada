import { Component, Input, Output, EventEmitter } from '@angular/core';
import { User } from '../User.model';
@Component({
  selector: 'app-modal',
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.scss']
})
export class ModalComponent {
  @Input() user!: User;
  @Output() close = new EventEmitter();
  newName!: string
  newEmail!: string
  newAge!: number
  newPhone!: string

  closeModal() {
    this.close.emit();
  }
  ngOnInit(): void {
    // Assign initial values *after* user is available
    if (this.user) {
      this.newName = this.user.name;
      this.newEmail = this.user.email;
      this.newAge = this.user.age;
      this.newPhone = this.user.phone;
    }
  }

  onSave() {
    this.user.name = this.newName;
    this.user.email = this.newEmail;
    this.user.age = this.newAge;
    this.user.phone = this.newPhone;
    this.closeModal()
  }
}
