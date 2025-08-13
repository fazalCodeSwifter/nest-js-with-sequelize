import { Body, Controller, Post } from '@nestjs/common';
import { UserService } from './user.service';

@Controller('api/auth')
export class UserController {
  constructor(private userService: UserService) {}

  @Post('')
  register(@Body() dto: any) {
    return this.userService.register(dto);
  }
}
