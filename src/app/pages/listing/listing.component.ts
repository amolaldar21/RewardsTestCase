import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Category } from '../../interface/category';
import { CategoryService } from '../../services/category.service';
import { Product } from '../../interface/product';
import { NavbarComponent } from '../../componets/navbar/navbar.component';
import { FooterComponent } from "../../componets/footer/footer.component";
import { ProductComponent } from "../product/product.component";

@Component({
  selector: 'app-listing',
  standalone: true,
  imports: [CommonModule, NavbarComponent, FooterComponent, ProductComponent],
  templateUrl: './listing.component.html',
  styleUrl: './listing.component.css',
})
export class ListingComponent {
  constructor() {
    
  }

 

}
