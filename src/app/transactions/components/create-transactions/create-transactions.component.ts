import { Component, Inject, inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { TransactionsService } from '../../services/transactions.service';
import { ToastrService } from 'ngx-toastr';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Transaction } from '../../models/Transactions';
import { Product } from '../../../products/models/Producto';
import { ProductsService } from '../../../products/services/products.service';

@Component({
  selector: 'app-create-transactions',
  standalone: false,
  templateUrl: './create-transactions.component.html',
  styleUrls: ['./create-transactions.component.css'],
})
export class CreateTransactionsComponent {
  transactionForm: FormGroup;
  productos: Product[] = [];

  private readonly _transactionsService = inject(TransactionsService);
  private readonly _toastrService = inject(ToastrService);
  private readonly _productService = inject(ProductsService);


  constructor(
    private dialogRef: MatDialogRef<CreateTransactionsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    // Recupera todos los productos al iniciar el componente
    this.getAllProducts();

    // Inicializar el formulario
    this.transactionForm = new FormGroup({
      date: new FormControl(new Date(), Validators.required),
      type: new FormControl(1, Validators.required),
      productId: new FormControl(null, Validators.required),
      quantity: new FormControl(1, [Validators.required, Validators.min(1)]),
      unitPrice: new FormControl(
        { value: 12, disabled: false },
        Validators.required
      ),
      totalPrice: new FormControl(
        { value: 10, disabled: false },
        Validators.required
      ),
      detail: new FormControl('', Validators.required),
    });

    // Actualiza el precio unitario cuando cambie el producto
    this.transactionForm
      .get('productoId')
      ?.valueChanges.subscribe((productId) => {
        // this.updatePrecioUnitario(productId);
      });
  }

  // Recupera los productos del servicio
  getAllProducts() {
    this._productService.getAllProducts().subscribe({
      next: (products) => {
        this.productos = products;
        console.log(this.productos);

        this._toastrService.success('Productos recuperados con éxito');
      },
      error: (err) => {
        console.error('Error al obtener productos', err);
      },
    });
  }

  updateUnitPrice(productId: number) {
    const producto = this.productos.find((p) => p.id === productId);
    if (producto) {
      this.transactionForm.get('unitPrice')?.setValue(producto.price);
      this.updateTotalPrice();
    }
  }

  updateTotalPrice() {
    const unitPrice = this.transactionForm.get('unitPrice')?.value || 0;
    const quantity = this.transactionForm.get('quantity')?.value || 0;
    this.transactionForm.get('totalPrice')?.setValue(unitPrice * quantity);
  }

  // Cierra el diálogo
  onNoClick(): void {
    this.dialogRef.close();
  }

  // Envia la transacción
  onSubmit(): void {
    console.log(this.transactionForm.value);

    if (this.transactionForm.valid) {
      const newTransaction: Transaction = this.transactionForm.value;

      this._transactionsService.createTransaction(newTransaction).subscribe({
        next: () => {
          this._toastrService.success('Transacción creada con éxito');
          this.dialogRef.close();
        },
        error: (err) => {
          console.error('Error al crear la transacción', err);
          this._toastrService.error('Error al crear la transacción');
        },
      });
    }
  }
}
