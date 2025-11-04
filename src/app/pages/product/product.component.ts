import { Component, inject } from '@angular/core';
import { CategoryService } from '../../services/category.service';
import { Product } from '../../interface/product';
import { CommonModule } from '@angular/common';
import { Category } from '../../interface/category';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product.component.html',
  styleUrl: './product.component.css'
})
export class ProductComponent {
   appliedFilters: string[] = ['e-Voucher', 'Electronics'];
  productList!: Product[] ;
   categories!: Category[] ;
  categoryService = inject(CategoryService);

  constructor() {
    this.categories = this.categoryService.getAllCategories();
       this.productList = this.categoryService.getAllProduct();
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
applySort(){
  
}

}
