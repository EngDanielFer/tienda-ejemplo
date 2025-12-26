import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { DrawerService } from '../../data-access/drawer.service';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './footer.html',
  styles: ``
})
export class Footer {
  private drawer = inject(DrawerService);

  openCartDrawer() {
    this.drawer.openCartDrawer();
  }
}
