import { Type } from "class-transformer";
import { IsInt, IsOptional, IsPositive } from "class-validator";

export class PaginationDto {

    @IsOptional()
    @Type(
        () => Number
    )
    @IsPositive()
    @IsInt()
    limit?: number;

    @IsOptional()
    @Type(
        () => Number
    )
    @IsPositive()
    @IsInt()
    skip?: number;
}
