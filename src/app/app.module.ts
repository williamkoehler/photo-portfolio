import { BrowserModule } from '@angular/platform-browser'
import { NgModule } from '@angular/core'
import { RouterModule, RouterOutlet } from '@angular/router'
import { HttpClientModule } from '@angular/common/http'

import { routes } from './app.routes'

import { AppComponent } from './app.component'
import { NavbarComponent } from './components/navbar/navbar.component'

import { GalleryComponent } from './pages/gallery/gallery.component'
import { FullGalleryComponent } from './pages/gallery/full-gallery/full-gallery.component'

import { AboutComponent } from './pages/about/about.component'

@NgModule({
    imports: [
        BrowserModule,
        RouterModule.forRoot(routes),
        RouterOutlet,
        HttpClientModule,
    ],
    declarations: [
        AppComponent,
        NavbarComponent,

        GalleryComponent,
        FullGalleryComponent,

        AboutComponent,
    ],
    bootstrap: [
        AppComponent
    ]
})
export class AppModule { }