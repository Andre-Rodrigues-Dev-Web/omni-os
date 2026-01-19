import { Component, OnInit } from '@angular/core';
import { SystemService, SystemStatus } from '../system.service';
import { PerformanceService } from '../performance.service';

@Component({
  selector: 'app-desktop',
  template: `
    <div class="desktop-background">
      <!-- Desktop Icons -->
      <div class="desktop-icons">
        <div class="icon" (click)="launchApp('omni-web')">
          <span class="icon-img">🌐</span>
          <span class="icon-label">OmniWeb</span>
        </div>
        <div class="icon" (click)="launchApp('omni-word')">
          <span class="icon-img">📝</span>
          <span class="icon-label">OmniWord</span>
        </div>
        
        <!-- Install Icon only visible in Live Mode -->
        <div *ngIf="status?.mode === 'LIVE'" class="icon install-icon" (click)="launchInstaller()">
          <span class="icon-img">💿</span>
          <span class="icon-label">Install OmniOS</span>
        </div>
      </div>

      <!-- Windows / Modals -->
      <div *ngIf="showInstaller" class="window glass-panel">
        <app-installer-wizard (close)="showInstaller = false"></app-installer-wizard>
      </div>

      <!-- Taskbar -->
      <div class="taskbar glass-panel">
        <div class="start-button">💠Start</div>
        <div class="taskbar-apps">
          <div class="task-item">Try OmniOS Mode</div>
        </div>
        <div class="system-tray">
           <button (click)="togglePerformance()" class="tray-btn" title="Toggle Lite Mode">
             {{ (isLite$ | async) ? '⚡ Lite' : '✨ Glass' }}
           </button>
           
           <!-- Battery Icon -->
           <div class="tray-item" *ngIf="battery" [title]="battery.percentage + '%'">
             🔋 {{ battery.percentage }}%
           </div>

           <!-- Power Menu (Simplified as buttons for now) -->
           <button class="tray-btn power-btn" (click)="systemReboot()" title="Restart">↻</button>
           <button class="tray-btn power-btn shutdown" (click)="systemShutdown()" title="Shutdown">⏻</button>

           <div class="clock">{{ currentTime | date:'shortTime' }}</div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host { display: block; height: 100vh; overflow: hidden; font-family: 'Segoe UI', sans-serif; }
    .desktop-background {
      width: 100%; height: 100%;
      background: url('assets/wallpaper.jpg') no-repeat center center fixed; 
      background-size: cover;
      /* Fallback if no image */
      background-color: #004e92;
    }
    .glass-panel {
      background: rgba(255, 255, 255, 0.2);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.3);
      box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
    }
    
    .desktop-icons { padding: 20px; display: flex; flex-direction: column; gap: 20px; }
    .icon { 
      width: 80px; text-align: center; cursor: pointer; color: white; text-shadow: 1px 1px 2px black;
      transition: transform 0.1s;
    }
    .icon:hover { transform: scale(1.05); background: rgba(255,255,255,0.1); border-radius: 5px; }
    .icon-img { display: block; font-size: 40px; margin-bottom: 5px; }
    
    .taskbar {
      position: absolute; bottom: 0; width: 100%; height: 48px;
      display: flex; align-items: center; justify-content: space-between;
      padding: 0 15px; color: white;
    }
    .system-tray { display: flex; align-items: center; gap: 10px; }
    .tray-btn { background: transparent; border: 1px solid rgba(255,255,255,0.3); color: white; cursor: pointer; border-radius: 4px; padding: 2px 6px; }
    .tray-btn.power-btn:hover { background: rgba(255,0,0,0.5); }
    .tray-item { color: white; font-size: 0.9em; }

    .window {
      position: absolute; top: 10%; left: 15%; width: 70%; height: 70%;
      border-radius: 10px; overflow: hidden;
    }
  `]
})
export class DesktopComponent implements OnInit {
  status: SystemStatus | null = null;
  showInstaller = false;
  currentTime = new Date();
  isLite$ = this.perf.isLiteMode$;
  battery: any = null;

  constructor(private systemService: SystemService, private perf: PerformanceService) { }

  ngOnInit() {
    this.systemService.getStatus().subscribe(s => this.status = s);

    // Poll Battery Status
    this.updateBattery();
    setInterval(() => this.updateBattery(), 30000);
    setInterval(() => this.currentTime = new Date(), 60000);
  }

  updateBattery() {
    this.systemService.getBatteryStatus().subscribe(b => this.battery = b);
  }

  togglePerformance() {
    this.perf.toggle();
  }

  launchApp(appName: string) {
    console.log(`Launching ${appName}...`);
    // Logic to open window MDI
  }

  // Power Actions
  systemReboot() {
    if (confirm('Restart System?')) this.systemService.reboot().subscribe();
  }

  systemShutdown() {
    if (confirm('Shutdown System?')) this.systemService.shutdown().subscribe();
  }

  launchInstaller() {
    this.showInstaller = true;
  }
}
```
