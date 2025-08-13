import { Component } from '@angular/core';
import { User } from './User.model';
import { dummy_users } from './dummyUser';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Card';
  users = dummy_users;
  editCardAtIndex: number | null = null;
  onEdit(index: number) {
    this.editCardAtIndex = index;
    console.log(this.editCardAtIndex)
  }
  onClose() {
    this.editCardAtIndex = null;
  }

}
