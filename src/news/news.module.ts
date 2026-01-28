import { Module} from "@nestjs/common";
import { NewsController } from "./news.controller";
import { Mongoose } from "mongoose";
import { MongooseModule } from "@nestjs/mongoose";
import { News, NewsSchema } from "./schemas/news.schema";
import { NewsService } from "./news.service";
import { LoginModule } from "src/login/login.module";

@Module({
  imports: [
    MongooseModule.forFeature([{ name: News.name, schema: NewsSchema }]),
    LoginModule
  ],
  controllers: [NewsController],
  providers: [NewsService],
})
export class NewsModule {
 

}