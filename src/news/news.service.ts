import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { News } from './schemas/news.schema';
import { CreateNewsDto } from './dto/createNews.dto';
import { Model, Types } from 'mongoose';
import { UpdateNewsDto } from './dto/updateNews.dto';

@Injectable()
export class NewsService {

    constructor(@InjectModel(News.name) private newsModel: Model<News>) {}

    async getAllNews() {
    const noticias = await this.newsModel.find().exec();
    console.log('Datos recuperados de Atlas:', noticias);
    
    return noticias;
}

    async getNewsBySlug(slug: string){
        const newsFound = await this.newsModel.findOne({ slug }).exec();

        if (!newsFound) {
            throw new NotFoundException(`Noticia con el slug ${slug} no encontrada`);
        }

        return newsFound;
    }

    async createNews(news: CreateNewsDto){
        const createdNews = new this.newsModel({
            ...news,
            imageUrls: news.imageUrls || [],
            authorId: new Types.ObjectId('64bfcdd1f4f29b1234567890'),

        });

        await createdNews.save();

        if (!createdNews) {
            console.error('Error al crear la noticia');
            throw new NotFoundException('No se pudo crear la noticia');
        }

        return { message: `Noticia creada ${news.slug} correctamente` };

    }

    async updateNews(news: UpdateNewsDto){
        const result = await this.newsModel.updateOne({slug: news.slug}, {...news}).exec();

        if (result.matchedCount === 0) {
            console.log(`No se encontró ninguna noticia con el slug: ${news.slug}`);
            throw new NotFoundException(`Noticia con slug ${news.slug} no encontrada`);
        } else if (result.modifiedCount === 0) {
            console.log(`No se modificó ninguna noticia con el slug: ${news.slug}`);
            throw new NotFoundException(`Noticia con slug ${news.slug} no encontrada`);
        } else {
            console.log(`Noticia con slug: ${news.slug} actualizada correctamente`);
            return { message: `Noticia actualizada ${news.slug} correctamente` };
        }

    }

    async deleteNews(slug: string){
        const result = await this.newsModel.deleteOne({slug}).exec();

        if (result.deletedCount === 0) {
            console.log(`No se encontró ninguna noticia con el slug: ${slug}`);
            throw new NotFoundException(`Noticia con slug /${slug} no encontrada`);
            
        } else {
            console.log(`No se encontró ninguna noticia con el slug: ${slug}`);
            return { message: `Noticia con slug: /${slug} eliminada correctamente` };
        }
        
    }


}
