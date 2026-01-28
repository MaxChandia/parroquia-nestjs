import {Schema, Prop, SchemaFactory} from "@nestjs/mongoose";
import { HydratedDocument, Types } from "mongoose";


export type UserDocument = HydratedDocument<User>;

@Schema({
    collection: 'User'
})

export class User {

    @Prop({required: true, unique: true})
    user: string;


    @Prop({required: true, select: false})
    password: string;
}

export const UserSchema = SchemaFactory.createForClass(User);