import { Routes } from '@angular/router';
import { GalleryComponent } from './pages/gallery/gallery.component';
import { AboutComponent } from './pages/about/about.component';
import { FullGalleryComponent } from './pages/gallery/full-gallery/full-gallery.component';

export const routes: Routes = [
    { path: '', pathMatch: 'full', redirectTo: '/gallery' },
    {
        path: 'gallery',
        children: [
            { path: '', component: GalleryComponent, },
            {
                path: 'full',
                children: [
                    { path: '', component: FullGalleryComponent, }
                ]
            }
        ]
    },
    {
        path: 'about',
        children: [
            { path: '', component: AboutComponent, }
        ]
    }
];
