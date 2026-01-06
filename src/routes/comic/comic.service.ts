import { Injectable } from '@nestjs/common'
import { unlink } from 'fs'
import { UploadFileServiceAbstract } from 'src/shared/services/files/upload-file.abstract'
@Injectable()
export class ComicService {
  constructor(private readonly uploadFileService: UploadFileServiceAbstract) {}

  async uploadFile(files: Array<Express.Multer.File>) {
    const result = await Promise.all(
      files.map((file) => {
        return this.uploadFileService
          .uploadedFile({
            filename: 'images/' + file.filename,
            filepath: file.path,
            contentType: file.mimetype,
          })
          .then((res) => {
            return { url: res.Location }
          })
      }),
    )
    // Xóa file sau khi upload lên S3
    await Promise.all(
      files.map((file) => {
        return unlink(file.path, (err) => {
          if (err) {
            console.log(err)
          }
        })
      }),
    )
    return {
      data: result,
    }
  }

  // async getPresignUrl(body: PresignedUploadFileBodyType) {
  //   const randomFilename = generateRandomFilename(body.filename)
  //   const presignedUrl = await this.uploadFileService.createPresignedUrlWithClient(randomFilename)
  //   const url = presignedUrl.split('?')[0]
  //   return {
  //     presignedUrl,
  //     url,
  //   }
  // }
}
