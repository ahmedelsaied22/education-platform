import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Transform } from "class-transformer";
import { IsEmail, IsEnum, IsNotEmpty, IsNumber, IsString, Matches, Max, Min, MinLength } from "class-validator"
import { UserRole } from "src/DB/entities/user.entity";

export class CreateUserDTO {
    @Transform(({value}) => value.trim())
    @IsString()
    @IsNotEmpty()
    @ApiProperty()
    readonly name?: string;

    @Transform(({value}) => value.toLowerCase())
    @IsEmail()
    @IsNotEmpty()
    @ApiProperty()
    readonly email?: string;

    @IsString()
    @MinLength(8)
    @ApiProperty()
    readonly password?: string;

    @IsEnum(UserRole)
    @ApiProperty({ default: UserRole.STUDENT })
    readonly role?: UserRole = UserRole.STUDENT;

    @IsString()
    @Matches(/^01[0125][0-9]{8}$/)
    @ApiProperty()
    readonly phone?: string;

    @IsNumber()
    @Min(10)
    @Max(80)
    @ApiPropertyOptional()
    readonly age?: number;

    @IsString()
    @ApiProperty()
    readonly country?: string;

    @IsString()
    @ApiPropertyOptional()
    readonly city?: string;
}