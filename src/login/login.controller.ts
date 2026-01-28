import { Body, Controller, Post } from '@nestjs/common';
import { LoginService } from './login.service';
import { User } from './schema/user.schema';

@Controller({})
export class LoginController {
    constructor(private readonly loginService: LoginService) {}

    @Post('/login')
    Login(@Body() body: User){
        return this.loginService.login(body.user, body.password);
    }
}
