import { Injectable } from '@angular/core';
import { Category } from '../interface/category';
import { categoryData } from '../sampleData/categories.data';
import { Product } from '../interface/product';
import { products } from '../sampleData/product.data';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  constructor() {}

  getAllCategories(): Category[] {
    return categoryData;
  }
  getAllProduct(): Product[] {
    return products;
  }
}
