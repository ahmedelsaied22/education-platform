import { Transform } from "class-transformer";
import { IsEnum, IsNotEmpty, IsNumber, IsObject, IsString } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";
import { LEDGER_ENTRY_TYPE_ENUM } from "src/DB/entities/ledger-entry.entity";

export class CreateEntryDTO {

    @IsString()
    @IsNotEmpty()
    @ApiProperty()
    ledgerAccountId?: string;

    @IsEnum(LEDGER_ENTRY_TYPE_ENUM)
    @ApiProperty()
    type?: LEDGER_ENTRY_TYPE_ENUM;

    @IsNumber()
    @IsNotEmpty()
    @ApiProperty()
    amount?: number;
}