import { z } from 'zod'
// model Comic {
//   id          String        @id @default(auto()) @map("_id") @db.ObjectId
//   title       String
//   slug        String        @unique
//   description String
//   coverImage  String?
//   status      ContentStatus @default(PENDING)
//   rating      Float         @default(0)
//   viewCount   Int           @default(0)

//   comicCategories ComicCategory[]
//   reviews         Review[]
//   chapters        Chapter[]

//   authorId    String? @db.ObjectId
//   author      User?   @relation("ComicCreatedBy", fields: [authorId], references: [id])
//   updatedById String? @db.ObjectId
//   updatedBy   User?   @relation("ComicUpdatedBy", fields: [updatedById], references: [id])

//   deletedAt DateTime?
//   createdAt DateTime  @default(now())
//   updatedAt DateTime  @updatedAt

//   @@index([deletedAt, status])
// }
export const ComicSchema = z.object({
  id: z.string(),
  title: z.string(),
  slug: z.string(),
  description: z.string(),
  coverImage: z.string().optional(),
  status: z.enum(['PENDING', 'PUBLISHED', 'ARCHIVED', 'DRAFT']).default('PENDING'),
  rating: z.number().default(0),
  viewCount: z.number().default(0),
  comicCategories: z.array(z.string()).optional(),
  reviews: z.array(z.string()).optional(),
  authorId: z.string().optional(),
  updatedById: z.string().optional(),
  deletedAt: z.date().optional(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
})

export const CreateComicSchema = z.object({
  title: z.string(),
  description: z.string(),
})

export const PresignedUploadFileBodySchema = z
  .object({
    filename: z.string(),
    filesize: z.number().max(1 * 1024 * 1024), // 1MB
  })
  .strict()

export const UploadFilesResSchema = z.object({
  data: z.array(
    z.object({
      url: z.string(),
    }),
  ),
})

export const PresignedUploadFileResSchema = z.object({
  presignedUrl: z.string(),
  url: z.string(),
})

export type PresignedUploadFileBodyType = z.infer<typeof PresignedUploadFileBodySchema>
