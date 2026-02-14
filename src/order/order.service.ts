import { Injectable } from '@nestjs/common';
import { Orders, OrderType } from 'src/temp/data.mock';

@Injectable()
export class OrderService {
  // This service would typically interact with a database or data source
  // For now, we will use a mock data structure

  private orders = Orders;

  public getOrder() {
    return this.orders;
  }

  public postOrder(order: OrderType) {
    this.orders.push(order);
    return this.orders;
  }

  public getOrderById(id: number): Promise<OrderType> {
    return new Promise((resolve) => {
      const orderId = Number(id);
      const selectedOrder = this.orders.find((order) => order.id === orderId);
      if (!selectedOrder) {
        throw new Error(`Order with id ${id} not found`);
      }
      return resolve(selectedOrder);
    });
  }
}
