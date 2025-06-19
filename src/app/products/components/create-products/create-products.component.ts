import { Component, inject, Inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Product } from '../../models/Producto';
import { ProductsService } from '../../services/products.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-create-products',
  standalone: false,
  templateUrl: './create-products.component.html',
  styleUrl: './create-products.component.css',
})
export class CreateProductsComponent {
  // Definir el formulario reactivo
  productForm!: FormGroup;
  //Modo de edicion o creacion
  isEditMode = false;

  private readonly _productService = inject(ProductsService);
  private readonly _toastrService = inject(ToastrService);

  constructor(
    private dialogRef: MatDialogRef<CreateProductsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.productForm = new FormGroup({
      name: new FormControl('', [Validators.required]),
      price: new FormControl('', [Validators.required, Validators.min(0)]),
      category: new FormControl('', [Validators.required]),
      imageUrl: new FormControl('', [Validators.required]),
      description: new FormControl('', [Validators.required]),
      stock: new FormControl(0, [Validators.required, Validators.min(0)]),
    });

    if (this.data) {
      this.productForm.setValue({
        name: this.data.name || '',
        price: this.data.price || 0,
        category: this.data.category || '',
        imageUrl: this.data.imageUrl || '',
        description: this.data.description || '',
        stock: this.data.stock || '',
      });
    }
  }

  onNoClick(): void {
    this.dialogRef.close();
  }

  onSubmit(): void {
    if (this.productForm.invalid) {
      return;
    }

    const newProduct: Product = { ...this.productForm.value };

    if (this.data) {
      newProduct.id = this.data.id;

      this._productService.updateProduct(newProduct).subscribe({
        next: (value) => {
          this.dialogRef.close(value);
          this._toastrService.success('Producto actualizado con éxito');
          this._productService.getAllProducts();
        },
        error: (err) => {
          console.log('Error al actualizar el producto', err);
        },
      });
    } else {
      this._productService.createProduct(newProduct).subscribe({
        next: (value) => {
          this.dialogRef.close(value);
          this._toastrService.success('Producto creado con éxito');
          this._productService.getAllProducts();
        },
        error: (err) => {
          console.error('Error al crear el producto', err);
          this._toastrService.error('Error al crear el producto');
        },
      });
    }
  }
}
