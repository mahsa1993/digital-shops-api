import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product } from './schemas/product.schema';

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel(Product.name) private productModel: Model<Product>,
  ) {}

  async create(data) {
    return await this.productModel.create(data);
  }

  async findAll() {
    return await this.productModel.find().exec();
  }

  async findOne(id: string) {
    return await this.productModel.findById(id).exec();
  }

  async update(id: string, data) {
    return await this.productModel.findByIdAndUpdate(id, data, { new: true });
  }

  async delete(id: string) {
    return await this.productModel.findByIdAndDelete(id);
  }
}
