import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms'; // Added for ngModel in OmniWeb

import { AppComponent } from './app.component';
import { DesktopComponent } from './desktop/desktop.component';
import { InstallerWizardComponent } from './installer/installer.component';
import { OmniSheetComponent } from './omni-sheet/omni-sheet.component';
import { OmniWordComponent } from './omni-word/omni-word.component';
import { OmniWebComponent } from './omni-web/omni-web.component';

@NgModule({
    declarations: [
        AppComponent,
        DesktopComponent,
        InstallerWizardComponent,
        OmniSheetComponent,
        OmniWordComponent,
        OmniWebComponent
    ],
    imports: [
        BrowserModule,
        HttpClientModule,
        FormsModule
    ],
    providers: [],
    bootstrap: [AppComponent]
})
export class AppModule { }
