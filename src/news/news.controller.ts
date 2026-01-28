import { Body, Controller, Delete, Get, Param, Patch, Post, Put, UseGuards } from "@nestjs/common";
import { NewsService } from "./news.service";
import { News } from "./schemas/news.schema";
import { CreateNewsDto } from "./dto/createNews.dto";
import { UpdateNewsDto } from "./dto/updateNews.dto";
import { AuthGuard } from "@nestjs/passport";

@Controller({})
export class NewsController{

    constructor(private readonly newsService: NewsService){}

    @Get('/noticias')
    getAllNews(){
        return this.newsService.getAllNews();
        
    }

    @Get('/noticias/:slug')
    getNewsBySlug(@Param('slug') slug: string){
        return this.newsService.getNewsBySlug(slug);
    }

    @UseGuards(AuthGuard('jwt'))
    @Post('/noticias')
    createNews(@Body() news: CreateNewsDto){
        return this.newsService.createNews(news);
    }

    @UseGuards(AuthGuard('jwt'))
    @Patch('/noticias/:slug')
    updateNews(@Body() news: UpdateNewsDto){
        return this.newsService.updateNews(news);
    }

    @UseGuards(AuthGuard('jwt'))
    @Delete('/noticias/:slug')
    deleteNews(@Param('slug') slug: string){
        return this.newsService.deleteNews(slug);
    }
}