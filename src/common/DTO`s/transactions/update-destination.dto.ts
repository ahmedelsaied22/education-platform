import { IsBoolean, IsNotEmpty } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class UpdateDestinationDTO {

    @IsBoolean()
    @IsNotEmpty()
    @ApiProperty()
    isActive?: boolean;

    @IsBoolean()
    @ApiProperty()
    isVerified?: boolean;

}