import { IsDateString, IsNumber, IsString } from 'class-validator';

export class CreateOrderDto {
  @IsNumber()
  customerId: number;

  @IsDateString()
  orderDate: string;

  @IsString()
  menuItemOrdered: string;

  @IsString()
  specialInstructions: string;

  @IsString()
  paymentMethod: string;

  @IsDateString()
  nextReservationDate: string;
}
