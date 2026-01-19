import { Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
    selector: 'app-omni-web',
    template: `
    <div class="app-window browser-theme">
      <div class="address-bar">
        <button (click)="go()">⬅</button>
        <button (click)="go()">➡</button>
        <button (click)="go()">⟳</button>
        <input type="text" [(ngModel)]="url" (keyup.enter)="go()" placeholder="Enter URL...">
      </div>
      <!-- 
        SECURITY WARNING: 
        Displaying arbitrary external content in an iframe can expose the user to 
        typical web risks. Since this is a browser wrapper, it is somewhat expected,
        but ensure SameSite cookies and Sandbox attributes are considered in production.
      -->
      <iframe [src]="safeUrl" class="browser-frame" sandbox="allow-forms allow-scripts allow-same-origin"></iframe>
    </div>
  `,
    styles: [`
    .app-window { display: flex; flex-direction: column; height: 100%; background: #fff; }
    .address-bar { padding: 8px; background: #ddd; display: flex; gap: 5px; }
    .address-bar input { flex: 1; padding: 5px; border-radius: 3px; border: 1px solid #999; }
    .browser-frame { flex: 1; border: none; width: 100%; height: 100%; }
  `]
})
export class OmniWebComponent {
    url = 'https://www.google.com/webhp?igu=1';
    safeUrl: SafeResourceUrl;

    constructor(private sanitizer: DomSanitizer) {
        this.safeUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.url);
    }

    go() {
        // Basic protocol fix
        if (!this.url.startsWith('http')) {
            this.url = 'https://' + this.url;
        }
        // Trusting the URL explicitly - Core requirement for a "Browser" app
        this.safeUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.url);
    }
}
