import {Schema, Prop, SchemaFactory} from "@nestjs/mongoose";
import { HydratedDocument, Types } from "mongoose";

export type NewsDocument = HydratedDocument<News>;

@Schema({
    timestamps: true,
    collection: 'Post'
})
export class News {
    @Prop({required: true})
    title: string;

    @Prop({required: true, unique: true})
    slug: string;

    @Prop({required: true})
    content: string;

    @Prop([String])
    imageUrls: string[];

    @Prop({type: Types.ObjectId, required: false})
    authorId?: Types.ObjectId;


}

export const NewsSchema = SchemaFactory.createForClass(News);