import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class PerformanceService {
    // Default to false, but can be auto-detected or toggled
    private isLiteModeSubject = new BehaviorSubject<boolean>(false);
    isLiteMode$ = this.isLiteModeSubject.asObservable();

    constructor() {
        this.detectHardware();
    }

    private detectHardware() {
        // Basic heuristic: frequent logic or user-agent checks could go here.
        // For now, we default to "Performance Mode" if we detect low concurrency or manually set.
        // Since we can't easily read RAM from browser reliably without newer APIs:

        // @ts-ignore
        if (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) {
            console.log('[Performance] Low core count detected. Enabling Lite Mode.');
            this.enableLiteMode(true);
        }
    }

    enableLiteMode(enabled: boolean) {
        this.isLiteModeSubject.next(enabled);
        if (enabled) {
            document.body.classList.add('lite-mode');
        } else {
            document.body.classList.remove('lite-mode');
        }
    }

    toggle() {
        this.enableLiteMode(!this.isLiteModeSubject.value);
    }
}
