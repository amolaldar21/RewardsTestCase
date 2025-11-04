import { Component, inject } from '@angular/core';
import { CategoryService } from '../../services/category.service';
import { Product } from '../../interface/product';
import { CommonModule } from '@angular/common';
import { Category } from '../../interface/category';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './product.component.html',
  styleUrl: './product.component.css'
})
export class ProductComponent {
  searchTerm: string = '';

   appliedFilters: string[] = ['e-Voucher', 'Electronics'];
  productList!: Product[] ;
   categories!: Category[] ;
  categoryService = inject(CategoryService);
 sortOrder: 'asc' | 'desc' = 'asc';
  constructor() {
    this.categories = this.categoryService.getAllCategories();
       this.productList = this.categoryService.getAllProduct();
        this.applySort();
  }

    getCategories(parentId?: number): Category[] {
       
      return this.categories.filter((category) => category.parent_Id === parentId);
    }
removeFilter(filter:string){
  this.appliedFilters=this.appliedFilters.filter(f=>f!==filter)

}
clearAllFilters(){
  this.appliedFilters=[]
}
  applySort() {
    if (this.sortOrder === 'asc') {
      this.productList.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      this.productList.sort((a, b) => b.name.localeCompare(a.name));
    }
  }
  setSort(order: 'asc' | 'desc') {
    this.sortOrder = order;
    this.applySort();
  }
  filterList() {
    this.productList=this.productList.filter(p=>p.name?.toLowerCase().includes(this.searchTerm.toLowerCase()))
  }
  
}


