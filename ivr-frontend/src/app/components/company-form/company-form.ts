import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { CompanyService } from '../../services/company';
import { ToastrService } from 'ngx-toastr';
import { DialogModule } from 'primeng/dialog';

@Component({
  selector: 'app-company-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, InputTextModule, ButtonModule, FormsModule, DialogModule],
  templateUrl: './company-form.html',
  styleUrls: ['./company-form.scss'],
})
export class CompanyFormComponent implements OnInit {
  
  companyForm!: FormGroup;
  companies: any[] = [];

  companyId: number | null = null; 

  showList: boolean = false;

  editingId: number | null = null;   // → kis company ko update karna hai
  buttonLabel: string = "Submit";    // → button dynamic


  searchText: string = "";
filteredCompanies: any[] = [];

  constructor(
    private fb: FormBuilder,
    private companyService: CompanyService,
    private toastr: ToastrService
  ) {}

  ngOnInit() {
    this.companyForm = this.fb.group({
      appName: ['', Validators.required],
      environment: ['', Validators.required],
      purpose: ['', Validators.required],
      appType: ['', Validators.required],
      insurance: ['', Validators.required],
      insuranceContact: ['', Validators.required],
    });
  }

  // --------------------- LOAD LIST -----------------------
  toggleList() {
    this.showList = !this.showList;

    if (this.showList) {
      this.loadCompanies();
    }
  }

  loadCompanies() {
    this.companyService.getAllCompanies().subscribe({
      next: (res) => {
        this.companies = res;
           this.filteredCompanies = res;   
      },
      error: () => {
        this.toastr.error("Failed to load companies");
      }
    });
  }


  onSearch() {
  const text = this.searchText.toLowerCase();

  this.filteredCompanies = this.companies.filter((c: any) =>
    c.appName.toLowerCase().includes(text) ||
    c.environment.toLowerCase().includes(text) ||
    c.purpose.toLowerCase().includes(text) ||
    c.appType.toLowerCase().includes(text) ||
    c.insurance.toLowerCase().includes(text) ||
    c.insuranceContact.toLowerCase().includes(text)
  );
}


  // ---------------------- ADD / UPDATE ----------------------
  onSubmit() {
    if (this.companyForm.invalid) {
      this.toastr.error("Please fill all required fields");
      return;
    }

    const formData = this.companyForm.value;

    // -------------------------------- UPDATE --------------------------------
    if (this.editingId !== null) {
      this.companyService.updateCompany(this.editingId, formData).subscribe({
        next: () => {
          this.toastr.success("Company Updated Successfully!");

          this.editingId = null;
          this.buttonLabel = "Submit";     
          this.companyForm.reset();
          this.loadCompanies();    
        },
        error: () => {
          this.toastr.error("Failed to Update Company");
        }
      });

      return;
    }

    // -------------------------------- ADD NEW --------------------------------
    this.companyService.addCompany(formData).subscribe({
      next: () => {
        this.toastr.success('Company Added Successfully!');
        this.companyForm.reset();
        this.loadCompanies();
      },
      error: () => {
        this.toastr.error('Failed to Add Company');
      },
    });
  }

  // ---------------------- EDIT (FORM FILL) ------------------------
  editCompany(company: any) {
    // this.editingId = company.appId;
 this.editingId = company.id;  
    this.companyForm.patchValue({
      appName: company.appName,
      environment: company.environment,
      purpose: company.purpose,
      appType: company.appType,
      insurance: company.insurance,
      insuranceContact: company.insuranceContact
    });

    this.buttonLabel = "Update Company";
  }

  // ---------------------- DELETE ------------------------
  deleteCompany(id: number) {
    if (confirm("Are you sure you want to delete this company?")) {

      this.companyService.deleteCompany(id).subscribe({
        next: () => {
          this.toastr.success("Company Deleted Successfully!");
          this.loadCompanies();
        },
        error: () => {
          this.toastr.error("Failed to Delete Company");
        }
      });

    }
  }

  // ---------------------- FIELD VALIDATION ------------------------
  onFieldBlur(fieldName: string) {
    const control = this.companyForm.get(fieldName);
    control?.markAsTouched();
  }

  isFieldInvalid(fieldName: string): boolean {
    const control = this.companyForm.get(fieldName);
    return !!(control && control.invalid && control.touched);
  }
}
