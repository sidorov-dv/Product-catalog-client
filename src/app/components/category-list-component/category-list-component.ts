import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { Router } from '@angular/router';
import { Category } from '../../constants/constants';
import { CategoryService } from '../../services/category.service';
import { faPencil, faTrash } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-category-list-component',
  standalone: false,
  templateUrl: './category-list-component.html',
})
export class CategoryListComponent implements OnInit, OnDestroy {

  public categories: Category[] = [];
  private sub = new Subscription();
  public faPencil = faPencil;
  public faTrash = faTrash;

  constructor(
    private categoryService: CategoryService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadCategories();
  }

  private loadCategories(): void {
    this.sub.add(
      this.categoryService.getCategories().subscribe(list => {
        this.categories = list;
      })
    );
  }

  public onAdd(): void {
    void this.router.navigate(['/categories/new']);
  }

  public onEdit(id: string): void {
    void this.router.navigate(['/categories', id, 'edit']);
  }

  public onDelete(id: string): void {
    this.categoryService.deleteCategory(id).subscribe(() => this.loadCategories());
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
  }

}
