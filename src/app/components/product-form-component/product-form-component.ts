import { Component, OnDestroy, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Product, Category } from '../../constants/constants';
import { ProductService } from '../../services/product.service';
import { CategoryService } from '../../services/category.service';
import { AuthService } from '../../services/auth.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-product-form-component',
  standalone: false,
  templateUrl: './product-form-component.html',
})
export class ProductFormComponent implements OnInit, OnDestroy {

  private sub = new Subscription();
  public form!: FormGroup;
  public categories: string[] = [];
  public isEdit = false;
  public submitted = false;
  public productId: string | null = null;

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private categoryService: CategoryService,
    private auth: AuthService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.productId = this.route.snapshot.paramMap.get('prodId');
    this.isEdit = !!this.productId;

    this.form = this.fb.group({
      name: ['', Validators.required],
      categoryName: ['', Validators.required],
      description: [''],
      price: [null, [Validators.required, Validators.min(0)]],
      generalNote: [''],
      specialNote: ['']
    });

    this.sub.add(
      this.categoryService.getCategories().subscribe(list => {
          this.categories = list.map(item => item.name);
      }),
    );

    if (this.isEdit) {
      this.sub.add(
        this.productService.getProductById(this.productId!).subscribe(product => {
          if (product) {
            this.form.patchValue(product);
          }
        }),
      );
    }

    if (!this.canEditSpecialNote) {
      this.form.get('specialNote')!.disable();
    }
  }

  public control(name: string): AbstractControl {
    return this.form.get(name)!;
  }

  public get canEditSpecialNote(): boolean {
    const role = this.auth.currentUser?.role;
    return role === 'admin' || role === 'advanced';
  }

  public submit(): void {
    this.submitted = true;
    if (this.form.invalid) {
      return;
    }

    const payload = this.form.getRawValue() as Omit<Product, '_id'>;
    if (this.isEdit) {
      this.productService.updateProduct(this.productId!, payload).subscribe(() => {
        void this.router.navigate(['/products']);
      });
    } else {
      this.productService.createProduct(payload).subscribe(() => {
        void this.router.navigate(['/products']);
      });
    }
  }

  public cancel(): void {
    void this.router.navigate(['/products']);
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
  }

}
