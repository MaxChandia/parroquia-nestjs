import { Injectable } from '@nestjs/common';
import { User } from './schema/user.schema';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class LoginService {
    constructor(@InjectModel(User.name) private userModel: Model<User>, private jwtService: JwtService) {}
    async login(user: string, password: string) {
    const userLogin = await this.userModel.findOne({ user }).select('+password').exec();

    if (!userLogin || userLogin.password !== password) {
        throw new UnauthorizedException('Credenciales inválidas');
    }


    return { 
        message: 'Login exitoso',
        access_token: await this.jwtService.signAsync({ userId: userLogin._id, username: userLogin.user }),
     };
}
}