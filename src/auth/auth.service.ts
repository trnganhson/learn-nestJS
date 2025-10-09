import { Injectable } from "@nestjs/common";
@Injectable({})//This is "Dependency Injection"
export class AuthService{
    register(){
        return{
            message: "Register an user"
        }
    }

    login(){
        return {
            message: "this is login"
        }
    }
}