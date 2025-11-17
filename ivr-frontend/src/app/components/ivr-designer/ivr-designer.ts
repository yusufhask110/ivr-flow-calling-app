//#region 
// import { Component, ViewChild } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { InputTextModule } from 'primeng/inputtext';
// import { ButtonModule } from 'primeng/button';
// import { CardModule } from 'primeng/card';
// import { AutoCompleteModule } from 'primeng/autocomplete';
// import { RippleModule } from 'primeng/ripple';
// import { CompanyService } from '../../services/company';
// import { LeftSidebarComponent } from "./left-sidebar/left-sidebar";
// import { IvrCenterComponent } from "./ivr-center/ivr-center";
// import { RightPanelComponent } from "./right-panel/right-panel";
// import { EventEmitter, Input, Output } from '@angular/core';
// import { DragDropModule } from 'primeng/dragdrop';
// import { ToastrService } from 'ngx-toastr';


// @Component({
//   selector: 'app-ivr-designer',
//   standalone: true,
//   imports: [
//     CommonModule,
//     FormsModule,
//     InputTextModule,
//     ButtonModule,
//     CardModule,
//     AutoCompleteModule,
  
//      DragDropModule,
    
//     LeftSidebarComponent,
//     IvrCenterComponent,
//     RightPanelComponent
// ],
//   templateUrl: './ivr-designer.html',
//   styleUrl: './ivr-designer.scss'
// })
// export class IvrDesignerComponent {
//   //  Variables
//   filteredCompanies: any[] = [];
//   selectedCompany: any = null;
//    selectedCompanyName: string = '';
//   ivrFlow: any[] = [];
//   selectedControl: any = null;

//   // Sidebar Controls
//   sidebarControls = [
//     { name: 'Wait', desc: 'Wait in the call' },
//     { name: 'DTMF', desc: 'Press button' },
//     { name: 'dDTMF', desc: 'Add dynamic input by Group' },
//     { name: 'TTS', desc: 'Convert text to speech' },
//     { name: 'Record', desc: 'Record calls' },
//     { name: 'Terminator', desc: 'End call' }
//   ];

//   constructor(private companyService: CompanyService , private MessageToater: ToastrService ) {}

//    @ViewChild('ivrCenter') ivrCenter!: IvrCenterComponent;
//      @Output() companySelected = new EventEmitter<any>();

//      // jab sidebar se event aata hai



//   onCompanySelected(company: any) {
//   this.selectedCompany = company;
//   // this.MessageToater.success("Company received in Desiner:", this.selectedCompany)
//   this.MessageToater.success(
    
//   `Company received in Designer: ${this.selectedCompany}`,
//   'Success'
// );
//   // console.log('Company received in Designer:', this.selectedCompany);
//   this.ivrFlow = []; //
// }

//   //  Add Control
//     addControl(control: any) {
//       if (!this.selectedCompany) {
//         alert('Please select a company first!');
//         return;
//       }

//       if (this.ivrFlow.length> 1 && 
//        this.ivrFlow[this.ivrFlow.length - 1].name === 'Terminator')

      
//        {
//          alert('Cannot add controls after Terminator');
//          return;
//       }
//         if (control.name === 'Wait') {
//     this.ivrFlow.push({ ...control, time: 10 });
//   } else {
//     this.ivrFlow.push({ ...control, time: null });
//   }


// }
      

     
  
   

//   // Select Control for Editing
//   editControl(control: any) {
//     this.selectedControl = control;
    
//   }

//   // Update Control Time
//   updateTime(value: number) {
//     if (this.selectedControl) {
//       this.selectedControl.time = value;
//     }
//   }

//   // Delete Control
//   deleteControl(control: any) {
//     const index = this.ivrFlow.indexOf(control);
//     if (index > -1) {
//       this.ivrFlow.splice(index, 1);
//       if (this.selectedControl === control) this.selectedControl = null;
//     }
//   }
// }

//#endregion

///-------------------------singla componest-----------------------//




import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { CdkDragDrop, DragDropModule, moveItemInArray } from '@angular/cdk/drag-drop';
import { ToastrService } from 'ngx-toastr';
import { CompanyService } from '../../services/company';

@Component({
  selector: 'app-ivr-designer',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    InputTextModule,
    ButtonModule,
    CardModule,
    AutoCompleteModule,
    DragDropModule,
  ],
  templateUrl: './ivr-designer.html',
  styleUrl: './ivr-designer.scss',
})
export class IvrDesignerComponent {
  constructor(private companyService: CompanyService, private toastr: ToastrService) {}

  // 🔹 Common Variables
  filteredCompanies: any[] = [];
  selectedCompany: any = null;
  selectedCompanyName: string = '';
  ivrFlow: any[] = [];
  selectedControl: any = null;

  tempTime: number | null = null;
  tempDesc: string = '';
  tempNumber: number = 0;

sidebarControls = [
  { id: 1, name: 'Wait', desc: 'Wait in the call' },
  { id: 2, name: 'DTMF', desc: 'Press button' },
  { id: 3, name: 'dDTMF', desc: 'Add dynamic input by Group' },
  { id: 4, name: 'TTS', desc: 'Convert text to speech' },
  { id: 5, name: 'Record', desc: 'Record calls' },
  { id: 6, name: 'Terminator', desc: 'End call' },
];
  //  Company Search
  searchCompany(event: any) {
    const query = event.query?.trim().toLowerCase() || '';
    if (!query) {
      this.companyService.getAllCompanies().subscribe({
        next: (res) => (this.filteredCompanies = res),
        error: (err) => console.error(err),
      });
      return;
    }
    this.companyService.searchCompany(query).subscribe({
      next: (res) => (this.filteredCompanies = res),
      error: (err) => console.error(err),
    });
  }

  //  When Company Selected
  onCompanySelect(event: any) {
    this.selectedCompany = event.value;
    this.selectedCompanyName = event.value.appName;
    this.ivrFlow = [];
    this.toastr.success(`Company selected: ${this.selectedCompany.appName}`, 'Success');


    // 🔹 Naya part — backend se IVR flow fetch karne ke liye
    
  this.companyService.getIVRFlowByCompany(this.selectedCompany.id).subscribe({
  next: (res: any[]) => {   
    if (res && res.length > 0) {  
      this.ivrFlow = res.map((item: any) => ({  
        name: item.controlName,
        desc: item.description,
        time: item.timeInSec,
        value: item.value_number
      }));
      this.toastr.info('IVR Flow loaded successfully!');
    } else {
      this.toastr.warning('No IVR flow found for this company');
    }
  },
  error: (err) => {
    console.error(err);
    this.toastr.error('Failed to load IVR Flow');
  },
});

  
  }

  //  Add Control (Left Sidebar)
  addControl(control: any) {

 if (!this.selectedCompany) {
      this.toastr.warning('Please select a company first!');
      return;
    }

    if (this.ivrFlow.length > 0 && this.ivrFlow[this.ivrFlow.length - 1].name === 'Terminator') {
      this.toastr.warning('Cannot add controls after Terminator');
      return;
    }
  

  
  

    const newCtrl = control.name === 'Wait' ?
     { ...control, time: 10, value: null } : { ...control, time: null, value: 0 };
    this.ivrFlow.push(newCtrl);
  }

  //  Edit Control (Right Panel)
  editControl(control: any) {
    this.selectedControl = control;

    if (control.name === 'Wait') {
      this.tempTime = control.time || 0;
      this.tempDesc = control.desc || '';
      this.tempNumber = 0;
    } else {
      this.tempNumber = control.value !== undefined && control.value !== null ? Number(control.value) : 0;
      this.tempDesc = control.desc || '';
      this.tempTime = 0;
    }
  }

  //  Local Save (Right Panel ka Save)
  saveLocal() {
    if (!this.selectedControl) {
      this.toastr.warning('No control selected!');
      return;
    }

    const index = this.ivrFlow.findIndex((c) => c === this.selectedControl);
    if (index !== -1) {
      const control = this.ivrFlow[index];

      

      if (control.name === 'Wait') {
        control.time = this.tempTime;
        control.value = null;
      } else {
        control.value = Number(this.tempNumber);
        control.time = undefined;
      }

      control.desc = this.tempDesc;
      this.ivrFlow = [...this.ivrFlow];
      this.toastr.success('Control updated locally!');
    }
  }

  

  save() {
  if (!this.selectedCompany) {
    this.toastr.warning('Please select a company first!');
    return;
  }

  if (this.ivrFlow.length === 0) {
    this.toastr.warning('Please add at least one control!');
    return;
  }

  // 🔹 Ek hi list banate hain poora flow ka
  const flowList = this.ivrFlow.map((ctrl) => ({
    companyId: this.selectedCompany.id,
    controlName: ctrl.name,
    description: ctrl.desc || '',
    timeInSec: ctrl.time || 0,
    value_number: ctrl.value || 0
  }));

  console.log('Sending full flow list:', flowList);

 
  this.companyService.saveIVRFlowList(flowList).subscribe({
    next: (res) => {
      console.log('Response:', res);
      this.toastr.success('IVR Flow saved successfully!');
    },
    error: (err) => {
      console.error('Error:', err);
      this.toastr.error('Failed to save IVR Flow');
    },
  });
}


  //  Delete Control
  deleteControl(control: any) {
    const i = this.ivrFlow.indexOf(control);
    if (i > -1) this.ivrFlow.splice(i, 1);
    if (this.selectedControl === control) this.selectedControl = null;
    
  }

  
  drop(event: CdkDragDrop<any[]>) {
  const prevIndex = event.previousIndex;
  const currentIndex = event.currentIndex;

  const draggedItem = this.ivrFlow[prevIndex];

 
  if (draggedItem.name === 'Terminator') {
    this.toastr.warning('Terminator control cannot be moved!');
    return;
  }



  if (this.ivrFlow[currentIndex].name === "Terminator"){
    this.toastr.warning("you cannot move anythig after Terminator!");
    return;
  }

  // otherwise normal move
  moveItemInArray(this.ivrFlow, prevIndex, currentIndex);
}

isAllControlsValid(): boolean {
  if (this.ivrFlow.length === 0) return false;

  // har control ke liye check karte hain required fields filled hain ya nahi
  for (let ctrl of this.ivrFlow) {
    if (!ctrl.name || ctrl.name.trim() === '') return false;

    // agar Wait hai to time zaroor filled hona chahiye
    if (ctrl.name === 'Wait' && (!ctrl.time || ctrl.time <= 0)) return false;

    // agar DTMF ya dDTMF hai to value required hai
    if ((ctrl.name === 'DTMF' || ctrl.name === 'dDTMF' || ctrl.name === 'TTS' ||  ctrl.name === 'Record') && (!ctrl.value || ctrl.value === 0)) return false;

    // description bhi required hai
    if (!ctrl.desc || ctrl.desc.trim() === '') return false;
  }

  // agar sab control valid hain
  return true;
}


getEditButtonClass(control: any): string {
  if (!control.name || control.name.trim() === '') return 'p-button-danger';
  if (control.name === 'Wait' && (!control.time || control.time <= 0)) return 'p-button-danger';
  if ((control.name === 'DTMF' || control.name === 'dDTMF' || control.name === 'TTS' ||  control.name === 'Record') && (!control.value || control.value === 0))
    return 'p-button-danger';
  if (!control.desc || control.desc.trim() === '') return 'p-button-danger';
  return 'p-button-success';
}



}



