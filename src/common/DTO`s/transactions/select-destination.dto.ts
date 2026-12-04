import { IsNotEmpty, IsString } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class SelectDestinationDTO {

    @IsString()
    @IsNotEmpty()
    @ApiProperty()
    destinationId?: string;

}