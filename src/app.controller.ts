import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import { AppService } from './app.service';
import { Student_assign } from './assignment';
@Controller('/assign')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('/save')
  async saveall() {
    return this.appService.saveall();
  }
  @Get()
  async getUser(@Query('id') id: string) {
    return await this.appService.getUserById(Number(id));
  }

  @Post('/putData')
  async putdata(@Body() dto: Student_assign) {
    return await this.appService.saveuser(dto);
  }
  @Delete('/delete/:id')
  async del1(@Param('id') id: number) {
    return await this.appService.delete2(id);
  }
}
