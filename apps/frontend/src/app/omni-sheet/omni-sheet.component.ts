import { Component } from '@angular/core';

@Component({
    selector: 'app-omni-sheet',
    template: `
    <div class="app-window sheet-theme">
      <div class="menu-bar">File | Edit | View | Insert | Format</div>
      <div class="toolbar">B I U | SAMPLES</div>
      <div class="grid">
        <div class="row header">
          <div class="cell header-col"></div>
          <div class="cell header-col" *ngFor="let col of cols">{{col}}</div>
        </div>
        <div class="row" *ngFor="let row of rows">
          <div class="cell header-col">{{row}}</div>
          <div class="cell" *ngFor="let col of cols" contenteditable="true"></div>
        </div>
      </div>
    </div>
  `,
    styles: [`
    .app-window { display: flex; flex-direction: column; height: 100%; background: #fff; color: #000; }
    .menu-bar { background: #f0f0f0; padding: 5px; }
    .toolbar { background: #e0e0e0; padding: 5px; border-bottom: 1px solid #ccc; }
    .grid { flex: 1; overflow: auto; display: table; width: 100%; }
    .row { display: table-row; }
    .cell { display: table-cell; border: 1px solid #ddd; padding: 2px; min-width: 50px; }
    .header-col { background: #f0f0f0; font-weight: bold; text-align: center; }
  `]
})
export class OmniSheetComponent {
    cols = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
    rows = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
}
