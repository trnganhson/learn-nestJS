import { Controller, Post, Req, Body } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { AuthDTO } from "./dto";//import a "folder"

@Controller('auth')
export class AuthController {
    //auth service is automatically created when initializing the controller    
    constructor(private authService: AuthService){
        
    }
    //some requests from client
    //POST:.../auth/register
    @Post("register")// register a new user
    register(@Body() authDTO: AuthDTO){
        //body type must be a "Data Transfer object" - DTO
        //now controller calls "service"
        //we need to validate email and password HERE!
        //not validate using class-validator AND class-transformer
        return this.authService.register(authDTO) 
    }
    //POST: .../auth/login
    @Post("login")
    login(@Body() authDTO: AuthDTO){
        return this.authService.login(authDTO)
    }
}
//export = "make public"