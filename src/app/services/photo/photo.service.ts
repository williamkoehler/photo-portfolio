import { HttpClient } from '@angular/common/http';
import { Injectable, isDevMode } from '@angular/core';
import { firstValueFrom, map, tap } from 'rxjs';

interface NginxFile {
    name: string;
    type: string;
    mtime: string;
    size: number;
}

const BASE_URL = '/assets/';
const PHOTOS_BASE_URL = BASE_URL + 'photos/';

@Injectable({
    providedIn: 'root'
})
export class PhotoService {
    private _photos?: string[];

    constructor(private httpClient: HttpClient) { }

    private async fetch(): Promise<void> {
        if (isDevMode()) {
            console.warn("Using debug photos set!");
            this._photos = [
                '/assets/20240928-3093.jpg',
                '/assets/20240927-2864.jpg',
                '/assets/20240927-2818.jpg',
                '/assets/20240927-2738.jpg',
                '/assets/20240927-2696.jpg',
                '/assets/20240922-2480.jpg',
                '/assets/20240922-2397.jpg',
                '/assets/20240922-2382.jpg',
                '/assets/20240922-2379.jpg',
                '/assets/20240922-2365.jpg',
                '/assets/20240922-2321.jpg',
                '/assets/20240921-2253.jpg',
                '/assets/20240921-2195.jpg',
                '/assets/20240921-2167.jpg',
                '/assets/20240921-2151.jpg',
                '/assets/20240918-2043.jpg',
                '/assets/20240918-2013.jpg',
                '/assets/20240918-1963.jpg',
                '/assets/20240918-1924.jpg',
                '/assets/20240918-1870.jpg',
                '/assets/20240918-1829.jpg',
                '/assets/20240918-1803.jpg',
                '/assets/20240918-1782.jpg',
                '/assets/20240918-1777.jpg',
                '/assets/20240907-1110.jpg',
                '/assets/20240907-1095.jpg',
                '/assets/20240907-.jpg',
                '/assets/20240901-1084.jpg',
                '/assets/20240901-1081.jpg',
                '/assets/20240901-1062.jpg',
                '/assets/20240901-1055.jpg',
                '/assets/20240831-0942.jpg',
                '/assets/20240707-9769.jpg',
                '/assets/20240509-9525.jpg',
            ]
        }

        if (!this._photos) {
            this._photos = await firstValueFrom(await this.httpClient.get<NginxFile[]>(PHOTOS_BASE_URL)
                .pipe(
                    map(rawFiles => rawFiles
                        .sort((a, b) => b.name.localeCompare(a.name))
                        .map(rawFile => `${PHOTOS_BASE_URL}${rawFile.name}`))));
        }
    }

    public async fetchMain(): Promise<string[]> {
        await this.fetch();
        return (this._photos ?? []).slice(0, 10);
    }

    public async fetchAll(): Promise<string[]> {
        await this.fetch();
        return this._photos ?? [];
    }
}
