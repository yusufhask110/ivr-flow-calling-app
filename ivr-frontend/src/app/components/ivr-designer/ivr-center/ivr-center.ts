// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-ivr-center',
//   imports: [],
//   templateUrl: './ivr-center.html',
//   styleUrl: './ivr-center.scss',
// })
// export class IvrCenter {

// }


import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CompanyService } from '../../../services/company';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { ToastrService } from 'ngx-toastr';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
// import { CdkDragDrop, moveItemInArray, DragDropModule } from '@angular/cdk/drag-drop';

@Component({
  selector: 'app-ivr-center',
  standalone: true,
  imports: [ ButtonModule, FormsModule, AutoCompleteModule , CommonModule, DragDropModule,CommonModule ],
  templateUrl: './ivr-center.html',
  styleUrl: './ivr-center.scss',
})
export class IvrCenterComponent {
   constructor(private companyService: CompanyService , private toastr: ToastrService) {}
 // 🔸 Variables
  filteredCompanies: any[] = [];
  selectedCompany: any = null;
  selectedCompanyName: string = '';


  @Output() companySelected = new EventEmitter<any>();
    @Input() ivrFlow: any[] = [];
  @Output() edit = new EventEmitter<any>();
  @Output() delete = new EventEmitter<any>();


 

  // 🔍 Search Companies
  searchCompany(event: any) {
    const query = event.query?.trim().toLowerCase() || '';
    console.log('Searching for:', query);

    if (!query) {
      this.companyService.getAllCompanies().subscribe({
        next: (res) => {
          this.filteredCompanies = res;
          console.log('All companies:', res);
        },
        error: (err) => console.error('Error fetching companies:', err)
      });
      return;
    }

    this.companyService.searchCompany(query).subscribe({
      next: (res) => {
        this.filteredCompanies = res;
        console.log('Filtered Companies:', this.filteredCompanies);
      },
      error: (err) => console.error('Search error:', err)
    });
  }

  // ✅ When Company Selected
  onCompanySelect(event: any) {
    this.selectedCompany = event.value;
    this.selectedCompanyName = event.value.appName;
    this.companySelected.emit(this.selectedCompany); 
    console.log('Selected Company:', this.selectedCompany);
  }






  onEdit(flow: any) {
    this.edit.emit(flow);
  }

  onDelete(flow: any) {
    this.delete.emit(flow);
  }


  saveData: any = {}; // variable jisme data save hoga

save() {
  if (!this.selectedCompany) {
    alert('Please select a company first!');
    return;
  }

  if (this.ivrFlow.length === 0) {
    alert('Please add at least one control!');
    return;
  }

  //  Combine company info + flow
  this.saveData = {
    company: this.selectedCompany,
    flow: this.ivrFlow
  };

  console.log('Saved Data:', this.saveData);

  // Optional: Show success message
  alert('Data saved successfully!');
}

 // 👇 ye method sirf ivrFlow ke order change karega
  drop(event: CdkDragDrop<any[]>) {
    moveItemInArray(this.ivrFlow, event.previousIndex, event.currentIndex);
    console.log('Reordered IVR Flow:', this.ivrFlow);
  }

}


