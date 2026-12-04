import { IsEnum, IsNotEmpty, IsString, Matches } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";
import { PAYMENT_TYPE_ENUM } from "src/DB/entities/withdrawal-destination.entity";

export class CreateDestinationDTO {

    @IsString()
    @IsNotEmpty()
    @Matches(/^01[0125][0-9]{8}$/)
    @ApiProperty({
        description: 'The phone number associated with the withdrawal destination',
        example: '+201234567890',
    })
    phoneNumber?: string;

}