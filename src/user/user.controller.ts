import { Get, Controller, Req, UseGuards } from '@nestjs/common';
import type { User } from '@prisma/client';
// import { AuthGuard } from '@nestjs/passport';
import type { Request } from 'express';
import { GetUser } from '../auth/decorator';
import { MyJwtguard } from '../auth/guard';

@Controller('users')
export class UserController {
    //path: .../users/me
    // @UseGuards(AuthGouard('jwt' ))
    @UseGuards(MyJwtguard)// you can alse make your own "decorator"
    @Get('me')
    me(@GetUser() user: User){
        //no protection !
        //we need "Guard" to project
        return user
        //Now we create a 'custom' guard
    }
}
