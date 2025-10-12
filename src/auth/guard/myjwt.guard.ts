import { AuthGuard } from "@nestjs/passport";

export class MyJwtguard extends AuthGuard('jwt') {
      
}