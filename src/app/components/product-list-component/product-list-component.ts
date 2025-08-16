import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';
import {Category, Product} from '../../constants/constants';
import { ProductService } from '../../services/product.service';
import { faPencil, faTrash } from '@fortawesome/free-solid-svg-icons';
import { AuthService } from '../../services/auth.service';
import { User } from '../../constants/constants';
import { SearchService } from '../../services/search.service';
import { debounceTime, switchMap, distinctUntilChanged } from 'rxjs/operators';
import { FormGroup, FormBuilder } from '@angular/forms';
import { CategoryService } from '../../services/category.service';

@Component({
  selector: 'app-product-list-component',
  standalone: false,
  templateUrl: './product-list-component.html',
})
export class ProductListComponent implements OnInit, OnDestroy {

  public products: Product[] = [];
  public categories: Category[] = [];
  public filterForm: FormGroup;
  public faPencil = faPencil;
  public faTrash = faTrash;
  private sub = new Subscription();

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private categoryService: CategoryService,
    private router: Router,
    private route: ActivatedRoute,
    private auth: AuthService,
    private searchService: SearchService,
  ) {
    this.filterForm = this.fb.group({
      category: ['all'],
      priceMin: [null],
      priceMax: [null],
    });
  }

  ngOnInit() {
    this.subscribeOnCategoriesList();
    this.subscribeOnQueryParams();
    this.subscribeOnFilterForm();
    this.subscribeOnSearch();
  }

  private loadProducts(): void {
    const { category, priceMin, priceMax } = this.filterForm.value;
    this.productService.getFilteredProducts({
      category: category || undefined,
      priceMin: priceMin !== null ? Number(priceMin) : undefined,
      priceMax: priceMax !== null ? Number(priceMax) : undefined
    }).subscribe(list => this.products = list);
  }

  private subscribeOnCategoriesList(): void {
    this.sub.add(
      this.categoryService.getCategories()
        .subscribe(cats => this.categories = cats)
    );
  }

  private subscribeOnQueryParams(): void {
    this.sub.add(
      this.route.queryParams.subscribe(params => {
        this.filterForm.patchValue({
          category: params['category'] || 'all',
          priceMin: params['priceMin'] || null,
          priceMax: params['priceMax'] || null,
        }, { emitEvent: false });
        this.loadProducts();
      })
    );
  }

  private subscribeOnFilterForm(): void {
    this.sub.add(
      this.filterForm.valueChanges.subscribe(() => this.updateQueryParams()),
    );
  }

  private updateQueryParams(): void {
    const { category, priceMin, priceMax } = this.filterForm.value;
    const query: any = {};

    if (category) query.category = category;
    if (priceMin >= 0)   query.priceMin = priceMin;
    if (priceMax >= 0)   query.priceMax = priceMax;

    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: query,
      queryParamsHandling: 'merge'
    });
  }

  public resetFilters(): void {
    this.filterForm.reset({
      category: 'all',
      priceMin: null,
      priceMax: null,
    });
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {},
      replaceUrl: true
    });
  }

  private subscribeOnSearch(): void {
    this.sub.add(
      this.searchService.search$
        .pipe(
          debounceTime(500),
          distinctUntilChanged(),
          switchMap(search => {
            return this.productService.searchProducts(search)
          })
        )
        .subscribe(searchResult => this.products = searchResult)
    );
  }

  public get user(): User | null {
    return this.auth.currentUser;
  }

  public onAdd(): void {
    void this.router.navigate(['/products/new']);
  }

  public onEdit(id: string): void {
    void this.router.navigate(['/products', id, 'edit']);
  }

  public onDelete(id: string): void {
    this.productService.deleteProduct(id)
      .subscribe(() => this.loadProducts());
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
  }

}
