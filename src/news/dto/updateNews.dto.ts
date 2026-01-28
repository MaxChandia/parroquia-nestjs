import {IsString, IsArray, IsOptional, MinLength, IsNotEmpty} from "class-validator";

export class UpdateNewsDto {
    @IsString()
    @IsOptional()
    @IsNotEmpty()
    @MinLength(5)
    title?: string;

    @IsString()
    @IsNotEmpty()
    @IsOptional()
    @MinLength(5)
    slug?: string;

    @IsString()
    @IsOptional()
    @IsNotEmpty()
    content: string;

    @IsArray()
    @IsString({ each: true })
    @IsOptional()
    imageUrls?: string[];
    
}