import { Controller } from '@nestjs/common'
import { ComicService } from './comic.service'

@Controller('comic')
export class ComicController {
  constructor(private readonly comicService: ComicService) {}

  //API POST COMIC
  // @Post()
  // @IsPublic()
  // @ZodSerializerDto(CreateComicDTO)
  // createComic(@Body() body: CreateComicDTO) {
  //   return this.comicService.createComic(body)
  // }

  // @Post('images/upload')
  // @ApiConsumes('multipart/form-data') // 1. Khai báo kiểu dữ liệu là form-data
  // @IsPublic()
  // @ApiBody({                          // 2. Định nghĩa schema cho Swagger
  //     schema: {
  //       type: 'object',
  //       properties: {
  //         files: {                     // Tên này phải trùng với tên trong FileInterceptor('avatar')
  //           type: 'string',
  //           format: 'binary',
  //         },
  //       },
  //     },
  //   })
  // @ZodSerializerDto(UploadFilesResDTO)
  // @UseInterceptors(
  //   FilesInterceptor('files', 100, {
  //     limits: {
  //       fileSize: 5 * 1024 * 1024, // 1MB
  //     },
  //   }),
  // )
  // uploadFile(
  //   @UploadedFiles(
  //     new ParseFilePipeWithUnlink({
  //       validators: [
  //         new MaxFileSizeValidator({ maxSize: 1 * 1024 * 1024 }), // 5MB
  //         new FileTypeValidator({ fileType: 'image/(JPG|jpg|jpeg|png|webp)$/ ' }),
  //       ],
  //     }),
  //   )
  //   files: Array<Express.Multer.File>,
  // ) {
  //   console.log(files)
  //   return this.comicsService.uploadFile(files)

  // }

  // @Post('images/upload/presigned-url')
  // @ZodSerializerDto(PresignedUploadFileResDTO)
  // @IsPublic()
  // async createPresignedUrl(@Body() body: PresignedUploadFileBodyDTO) {
  //   return this.comicsService.getPresignUrl(body)
  // }
}
