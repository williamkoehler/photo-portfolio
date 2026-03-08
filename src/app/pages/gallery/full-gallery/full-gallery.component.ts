import { ChangeDetectorRef, Component, ElementRef, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { PhotoService } from '../../../services/photo/photo.service';

@Component({
    selector: 'app-full-gallery',
    templateUrl: './full-gallery.component.html',
    styleUrl: './full-gallery.component.scss'
})
export class FullGalleryComponent {
    photos: string[] = [];

    showPreview: boolean = false;
    preview?: string;

    @ViewChild('gallery', { read: ElementRef })
    private gallery!: ElementRef<HTMLElement>;

    @ViewChildren('photo', { read: ElementRef })
    photoElements!: QueryList<ElementRef<HTMLElement>>;

    private observer!: IntersectionObserver;

    constructor(private changeDetector: ChangeDetectorRef, private photoService: PhotoService) { }

    async ngAfterViewInit() {
        // Fetch photos
        this.photos = await this.photoService.fetchAll();
        this.changeDetector.detectChanges();

        if ('IntersectionObserver' in window) {
            const observerOptions = {
                root: this.gallery.nativeElement,
                rootMargin: '0px',
                threshold: 0.01
            };
            this.observer = new IntersectionObserver((entries, observer) => {
                entries.forEach((entry, i) => {
                    if (entry.isIntersecting) {
                        entry.target.setAttribute('visible', '');

                        // Stop observing once animated
                        observer.unobserve(entry.target);
                    }
                });
            }, observerOptions);
        }
        else {
            for (let photoElement of this.photoElements) {
                photoElement.nativeElement.setAttribute('visible', '');
            }
        }
    }

    makeAppear(index: number) {
        const nextPhotoElement = this.photoElements.get(index);
        if (nextPhotoElement)
            this.observer.observe(nextPhotoElement.nativeElement);
    }
}
