import { IsArray, IsNotEmpty, IsNumber, IsString, ValidateNested } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";
import { CURRENCY_ENUM, LEDGER_TRANSACTION_TYPE_ENUM } from "src/DB/entities/ledger-transaction.entity";
import { CreateEntryDTO } from "./ledgerEntry.dto";
import { Type } from "class-transformer";

export class CreateLessonDTO {

    @IsString()
    @IsNotEmpty()
    @ApiProperty()
    type?: LEDGER_TRANSACTION_TYPE_ENUM;

    @IsNumber()
    @IsNotEmpty()
    @ApiProperty()
    amount?: number;

    @IsString()
    @ApiProperty()
    currency?: CURRENCY_ENUM;

    @IsString()
    @ApiProperty()
    description?: string;

    @IsString()
    @ApiProperty()
    reference?: string;

    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => CreateEntryDTO)
    @ApiProperty({ type: [CreateEntryDTO] })
    entries?: CreateEntryDTO[]

}