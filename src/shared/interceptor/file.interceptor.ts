import { BadRequestException } from '@nestjs/common'
import { FileInterceptor } from '@nestjs/platform-express'

export function ImageUploadInterceptor() {
  return FileInterceptor('file', {
    limits: {
      fileSize: 5 * 1024 * 1024, // 5MB
    },
    fileFilter: (req, file, cb) => {
      const allowed = ['image/jpeg', 'image/jpg']

      if (!allowed.includes(file.mimetype)) {
        return cb(new BadRequestException('Chỉ cho phép JPG / JPEG'), false)
      }

      cb(null, true)
    },
  })
}
