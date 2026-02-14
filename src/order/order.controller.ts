import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { OrderService } from './order.service';
import { OrderType } from 'src/temp/data.mock';

@Controller('order')
export class OrderController {
  constructor(private orderService: OrderService) {}

  @Get()
  public getOrder() {
    return this.orderService.getOrder();
  }

  @Post()
  public postOrder(@Body() customer: OrderType) {
    return this.orderService.postOrder(customer);
  }

  @Get(':id')
  public async getOrderById(@Param('id') id: number) {
    const result = await this.orderService.getOrderById(id);
    return result;
  }
}
