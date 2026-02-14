import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import { CustomerService } from './customer.service';
import { CreateCustomerDto } from './dto/create-customer.dto';

@Controller('customer')
export class CustomerController {
  constructor(private customerService: CustomerService) {}

  @Get()
  public getCustomer() {
    return this.customerService.getCustomer();
  }

  @Post()
  public postCustomer(@Body() customer: CreateCustomerDto) {
    return this.customerService.postCustomer(customer);
  }

  @Get(':id')
  public async getCustomerById(@Param('id') id: number) {
    const result = await this.customerService.getCustomerById(id);
    return result;
  }

  @Delete(':id')
  public async deleteCustomer(@Param('id') id: number) {
    const result = await this.customerService.deleteCustomer(id);
    return result;
  }

  @Post(':id')
  public async putCustomer(
    @Param('id') id: number,
    @Query() query: { property_name: string; property_value: string | number },
  ) {
    const propertyName = query.property_name;
    const propertyValue = query.property_value;
    const result = await this.customerService.putCustomer(
      id,
      propertyName,
      propertyValue,
    );
    return result;
  }
}
