import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { PhotoService } from '../../services/photo/photo.service';

@Component({
    selector: 'app-gallery',
    templateUrl: './gallery.component.html',
    styleUrl: './gallery.component.scss'
})
export class GalleryComponent implements AfterViewInit {
    ready: boolean = false;
    photos: string[] = [];

    @ViewChild('gallery', { read: ElementRef })
    gallery!: ElementRef<HTMLElement>;

    constructor(private changeDetector: ChangeDetectorRef, private photoService: PhotoService) { }

    async ngAfterViewInit() {
        this.gallery.nativeElement.addEventListener('wheel', (event) => this.transformScroll(event));

        // Fetch photos
        this.photos = await this.photoService.fetchMain();
        this.changeDetector.detectChanges();

        this.preloadPhotos(this.photos).then(() => {
            this.ready = true;
            this.changeDetector.markForCheck();
        });
    }

    private preloadPhotos(photos: string[]): Promise<void[]> {
        const promises = photos.map(photo => {
            return new Promise<void>((resolve, _) => {
                const image = new Image();
                image.src = photo;
                image.loading = 'eager';
                image.onload = () => resolve();
                image.onerror = () => {
                    console.warn('Failed to load image:', photo);
                    resolve();
                }
            });
        });

        return Promise.all(promises);
    }

    transformScroll(event: WheelEvent) {
        // Transform vertical scroll into horizontal scroll
        if (event.currentTarget) {
            let deltaX = event.deltaX ?? 0;
            if (event.deltaY) {
                deltaX += event.deltaY;
                (event.currentTarget as any).scrollLeft += deltaX;
                event.preventDefault();
            }
        }
    }

    // mouseDown(event: MouseEvent) {
    //     this.isMouseDown = true;

    //     this.mouseX = event.pageX - this.galerie.nativeElement.offsetLeft;

    //     event.preventDefault();
    // }
    // mouseUp(event: MouseEvent) {
    //     this.isMouseDown = false;

    //     event.preventDefault();
    // }
    // mouseLeave(event: MouseEvent) {
    //     this.isMouseDown = false;

    //     event.preventDefault();
    // }

    // mouseMove(event: MouseEvent) {
    //     // Allow dragging
    //     if (this.isMouseDown) {
    //         event.preventDefault();

    //         const currentMouseX = event.pageX - this.galerie.nativeElement.offsetLeft;
    //         const deltaX = this.mouseX - currentMouseX;
    //         this.mouseX = currentMouseX;

    //         this.galerie.nativeElement.scrollLeft += deltaX;
    //     }
    // }
}
