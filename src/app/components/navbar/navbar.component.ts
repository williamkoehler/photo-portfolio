import { Component } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';

@Component({
    selector: 'app-navbar',
    templateUrl: './navbar.component.html',
    styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
    showLeft: boolean = false;

    constructor(private router: Router) {
        router.events.subscribe((val) => {
            this.showLeft = false;
        });
    }
}
