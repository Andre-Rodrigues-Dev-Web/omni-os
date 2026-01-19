import { Component, EventEmitter, Output, OnInit } from '@angular/core';
import { SystemService, DiskInfo } from '../system.service';

@Component({
    selector: 'app-installer-wizard',
    template: `
    <div class="wizard-container">
      <div class="wizard-header">
        <h2>Install OmniOS</h2>
        <button (click)="close.emit()">X</button>
      </div>
      
      <div class="wizard-content">
        <!-- Step 1: Welcome -->
        <div *ngIf="step === 1">
          <h3>Welcome to OmniOS Installer</h3>
          <p>This wizard will guide you through installing OmniOS on your computer.</p>
          <p>Warning: This will erase data on the selected drive.</p>
          <button class="btn-primary" (click)="step = 2">Next</button>
        </div>

        <!-- Step 2: Select Disk -->
        <div *ngIf="step === 2">
          <h3>Select Installation Drive</h3>
          <div class="disk-list">
            <div *ngFor="let disk of disks" class="disk-item" 
                 [class.selected]="selectedDisk === disk" 
                 (click)="selectedDisk = disk">
              <strong>{{ disk.model }}</strong> ({{ disk.size }}) - {{ disk.device }}
            </div>
          </div>
          <div *ngIf="disks.length === 0">Loading disks...</div>
          <div class="actions">
            <button (click)="step = 1">Back</button>
            <button class="btn-primary" [disabled]="!selectedDisk" (click)="startInstall()">Install</button>
          </div>
        </div>

        <!-- Step 3: Interior -->
        <div *ngIf="step === 3">
          <h3>Installing...</h3>
          <div class="progress-bar">
            <div class="fill" [style.width.%]="progress"></div>
          </div>
          <p>{{ statusMessage }}</p>
        </div>
        
        <!-- Step 4: Finish -->
        <div *ngIf="step === 4">
          <h3>Installation Complete!</h3>
          <p>Please remove the installation media and reboot.</p>
          <button class="btn-primary" (click)="reboot()">Reboot Now</button>
        </div>
      </div>
    </div>
  `,
    styles: [`
    .wizard-container { height: 100%; display: flex; flex-direction: column; color: #fff; }
    .wizard-header { 
      padding: 15px; border-bottom: 1px solid rgba(255,255,255,0.1); 
      display: flex; justify-content: space-between; align-items: center;
    }
    .wizard-content { padding: 30px; flex: 1; }
    
    .disk-item { 
      padding: 10px; margin: 10px 0; background: rgba(0,0,0,0.2); 
      border-radius: 5px; cursor: pointer; border: 1px solid transparent;
    }
    .disk-item.selected { border-color: #00a8ff; background: rgba(0, 168, 255, 0.2); }
    
    .btn-primary { 
      background: #0078d7; color: white; border: none; padding: 10px 20px; 
      border-radius: 4px; cursor: pointer; margin-left: 10px;
    }
    
    .progress-bar { 
      height: 20px; background: rgba(0,0,0,0.3); border-radius: 10px; margin: 20px 0; overflow: hidden; 
    }
    .fill { height: 100%; background: #00ce00; transition: width 0.3s; }
  `]
})
export class InstallerWizardComponent implements OnInit {
    @Output() close = new EventEmitter<void>();

    step = 1;
    disks: DiskInfo[] = [];
    selectedDisk: DiskInfo | null = null;
    progress = 0;
    statusMessage = '';

    constructor(private system: SystemService) { }

    ngOnInit() {
        this.system.getDisks().subscribe(disks => this.disks = disks);
    }

    startInstall() {
        if (!this.selectedDisk) return;
        this.step = 3;
        this.statusMessage = 'Partitioning Disk...';

        this.system.partitionDisk(this.selectedDisk.device).subscribe({
            next: (res) => {
                this.statusMessage = 'Copying System Files...';
                this.simulateCopy();
            },
            error: (err) => {
                this.statusMessage = 'Error: ' + err.message;
            }
        });
    }

    simulateCopy() {
        let p = 0;
        const interval = setInterval(() => {
            p += 5;
            this.progress = p;
            if (p >= 100) {
                clearInterval(interval);
                this.statusMessage = 'Done.';
                this.step = 4;
            }
        }, 200);
    }

    reboot() {
        console.log("Reboot requested via API (Not implemented in web-only mode)");
        window.location.reload();
    }
}
