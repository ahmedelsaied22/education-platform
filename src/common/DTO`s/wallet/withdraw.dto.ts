import { IsNotEmpty, IsString } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class WithdrawDTO {

    @IsString()
    @IsNotEmpty()
    @ApiProperty()
    walletId?: string;

    @IsNotEmpty()
    @ApiProperty()
    amount ?: number;
}
