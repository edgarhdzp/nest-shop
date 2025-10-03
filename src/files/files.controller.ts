import { Controller, Post, ParseFilePipe, UploadedFile, UseInterceptors, BadRequestException, Get, Param, Res, Header, StreamableFile } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';

import { diskStorage } from 'multer';

import { FilesService } from './files.service';

import { fileFilter, fileNamer } from './helpers';
import { createReadStream } from 'fs';
import { ConfigService } from '@nestjs/config';

@Controller('files')
export class FilesController {
  constructor(
    private readonly filesService: FilesService,
    private readonly configService: ConfigService
  ) {}

  @Get('product/:imageName')
  @Header('Content-Type', 'image/jpeg')
  findProductImage(
    @Param('imageName') imageName: string
  ) {
    const stream = createReadStream(this.filesService.getStaticProductImage(imageName));    
    return new StreamableFile(stream);
  }

  @Post('product')
  @UseInterceptors(FileInterceptor('file', {
    fileFilter: fileFilter,
    storage: diskStorage({
      destination: './static/uploads',
      filename: fileNamer
    })
  }))
  uploadFile(
    @UploadedFile('file', ParseFilePipe) file: Express.Multer.File,
  ) {
    if (!file) throw new BadRequestException('Make sure that the file is an image');

    const secureUrl = `${this.configService.get('HOST_API')}/files/product/}${file.filename}`
    return { secureUrl }
  }

}
