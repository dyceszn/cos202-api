import { IsBoolean, IsDateString, IsString } from 'class-validator';

export class CreateCustomerDto {
  @IsString()
  firstName: string;

  @IsString()
  surname: string;

  @IsString()
  middleName: string;

  @IsDateString()
  dateOfBirth: string;

  @IsString()
  homeAddress: string;

  @IsDateString()
  dateOfRegistration: string;

  @IsBoolean()
  _23120111011: boolean;
}
