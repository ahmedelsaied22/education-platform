import { IsNotEmpty, IsNumber, IsString } from "class-validator";
import { ApiProperty } from "node_modules/@nestjs/swagger/dist/decorators/api-property.decorator";
import { Transform } from "class-transformer";

export class UpdateLessonDTO {

    @Transform(({value}) => value.trim().toLowerCase())
    @IsString()
    @IsNotEmpty()
    @ApiProperty()
    title?: string;

    @IsNumber()
    @ApiProperty()
    order?: number;
}