import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface SystemStatus {
    online: boolean;
    mode: 'LIVE' | 'INSTALL';
    lowLevelSupport: boolean;
}

export interface DiskInfo {
    device: string;
    model: string;
    size: string;
    type: string;
}

@Injectable({
    providedIn: 'root'
})
export class SystemService {
    private apiUrl = '/api'; // Proxy config required in angular.json or setup

    constructor(private http: HttpClient) { }

    getStatus(): Observable<SystemStatus> {
        return this.http.get<SystemStatus>(`${this.apiUrl}/status`);
    }

    getSystemInfo(): Observable<any> {
        return this.http.get<any>(`${this.apiUrl}/system/info`);
    }

    getDisks(): Observable<DiskInfo[]> {
        return this.http.get<DiskInfo[]>(`${this.apiUrl}/system/disks`);
    }

    partitionDisk(device: string): Observable<any> {
        return this.http.post<any>(`${this.apiUrl}/installer/partition`, { device });
    }

    getBatteryStatus(): Observable<any> {
        return this.http.get<any>(`${this.apiUrl}/power/battery`);
    }

    reboot(): Observable<any> {
        return this.http.post<any>(`${this.apiUrl}/power/reboot`, {});
    }

    shutdown(): Observable<any> {
        return this.http.post<any>(`${this.apiUrl}/power/shutdown`, {});
    }
}
