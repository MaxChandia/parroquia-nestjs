import {IsString, IsArray, IsOptional, MinLength, IsNotEmpty} from "class-validator";

export class CreateNewsDto {
    @IsString()
    @IsNotEmpty()
    @MinLength(5)
    title: string;

    @IsString()
    @IsNotEmpty()
    @MinLength(5)
    slug: string;

    @IsString()
    @IsNotEmpty()
    content: string;

    @IsArray()
    @IsString({ each: true })
    @IsOptional()
    imageUrls?: string[];
    
}