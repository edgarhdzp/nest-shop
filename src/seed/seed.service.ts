import { Injectable } from '@nestjs/common';
import { ProductsService } from './../products/products.service';
import { initialData } from './data/seed-data';

@Injectable()
export class SeedService {

  constructor(
    private readonly productsService: ProductsService,
  ) {}

  async runSeed() {
    await this.loadProducts()
    return 'This action adds a new seed';
  }

  private async loadProducts() {
    await this.productsService.deleteAllProducts()
    
    const products = initialData.products
    
    const insertPromises: any = [];

    products.forEach( product => {
      insertPromises.push( this.productsService.create(product) )
    })

    await Promise.all(insertPromises)

    return true
  }

}
