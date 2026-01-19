import { Component } from '@angular/core';

@Component({
    selector: 'app-omni-word',
    template: `
    <div class="app-window word-theme">
      <div class="title-bar">Unititled Document - OmniWord</div>
      <div class="ribbon">
        <button>Bold</button> <button>Italic</button> <button>Underline</button>
      </div>
      <div class="document-area">
        <div class="paper" contenteditable="true">
          <h1>OmniOS Document</h1>
          <p>Start typing here...</p>
        </div>
      </div>
    </div>
  `,
    styles: [`
    .app-window { display: flex; flex-direction: column; height: 100%; background: #f3f3f3; color: black; }
    .ribbon { background: #fff; padding: 10px; border-bottom: 1px solid #ccc; }
    .document-area { flex: 1; padding: 20px; overflow: auto; display: flex; justify-content: center; }
    .paper { width: 800px; min-height: 1000px; background: white; padding: 40px; box-shadow: 0 0 10px rgba(0,0,0,0.1); outline: none; }
  `]
})
export class OmniWordComponent { }
