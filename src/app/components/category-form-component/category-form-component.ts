import { Component, OnInit } from '@angular/core';
import {AbstractControl, FormBuilder, FormGroup, Validators} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Category } from '../../constants/constants';
import { CategoryService } from '../../services/category.service';

@Component({
  selector: 'app-category-form-component',
  standalone: false,
  templateUrl: './category-form-component.html',
})
export class CategoryFormComponent implements OnInit {

  public form!: FormGroup;
  public isEdit = false;
  public categoryId: string | null = null;
  public submitted = false;

  constructor(
    private fb: FormBuilder,
    private service: CategoryService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.categoryId = this.route.snapshot.paramMap.get('catId');
    this.isEdit = !!this.categoryId;

    this.form = this.fb.group({
      name: ['', Validators.required]
    });

    if (this.isEdit) {
      this.service.getCategoryById(this.categoryId!).subscribe(cat => {
        if (cat) {
          this.form.patchValue({ name: cat.name });
        }
      });
    }
  }

  public submit() {
    this.submitted = true;
    if (this.form.invalid) {
      return;
    }

    const catName = { name: this.form.value.name };
    if (this.isEdit) {
      this.service.updateCategory(this.categoryId!, catName.name).subscribe(() => {
        void this.router.navigate(['/categories']);
      });
    } else {
      this.service.createCategory(catName.name).subscribe(() => {
        void this.router.navigate(['/categories']);
      });
    }
  }

  public cancel() {
    void this.router.navigate(['/categories']);
  }

  public control(name: string): AbstractControl {
    return this.form.get(name)!;
  }

}
