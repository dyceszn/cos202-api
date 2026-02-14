import { HttpException, Injectable } from '@nestjs/common';
import { Customers, CustomerType } from 'src/temp/data.mock';
import { CreateCustomerDto } from './dto/create-customer.dto'; // ✅ DTO import

@Injectable()
export class CustomerService {
  private customers = Customers;

  public getCustomer() {
    return this.customers;
  }

  public getCustomerById(id: number): Promise<CustomerType> {
    const customerId = Number(id);
    return new Promise((resolve) => {
      const selectedCustomer = this.customers.find(
        (customer) => customer.id === customerId,
      );
      if (!selectedCustomer) {
        throw new HttpException(`Customer with id ${id} not found`, 404);
      }
      return resolve(selectedCustomer);
    });
  }

  public postCustomer(customer: CreateCustomerDto) {
    // Optionally add your own logic to generate an ID
    const newCustomer = {
      id: this.customers.length + 1, // auto-generate a new ID
      ...customer,
    };
    this.customers.push(newCustomer);
    return this.customers;
  }

  public deleteCustomer(id: number): Promise<CustomerType[]> {
    const customerId = Number(id);
    return new Promise((resolve) => {
      const selcetedCustomerIndex = this.customers.findIndex(
        (customer) => customer.id === customerId,
      );
      if (selcetedCustomerIndex === -1) {
        throw new HttpException(`Customer with id ${id} not found`, 404);
      }
      this.customers.splice(selcetedCustomerIndex, 1);
      return resolve(this.customers);
    });
  }

  public putCustomer(
    id: number,
    propertyName: string,
    propertyValue: string | number,
  ): Promise<CustomerType[]> {
    const customerId = Number(id);
    return new Promise((resolve) => {
      const selcetedCustomerIndex = this.customers.findIndex(
        (customer) => customer.id === customerId,
      );
      if (selcetedCustomerIndex === -1) {
        throw new HttpException(`Customer with id ${id} not found`, 404);
      }
      this.customers[selcetedCustomerIndex][propertyName] = propertyValue;
      return resolve(this.customers);
    });
  }
}
