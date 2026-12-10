---
title: Supabase for Image Storage
description: Why I ditched the local file system for uploads, and how I handle images with Multer and Supabase Storage instead.
date: 2025-08-19
tags: [supabase, storage bucket, backend]
cover: /images/storage.webp
coverSize: 480x264
coverAlt: Illustration: a cloud labelled Cloud Storage connected to music, videos, documents, pictures, files, contacts and sharing.
draft: false
---

When I first started building backend applications, I stored images and uploaded files on the local file system. Save the file to an `uploads/` folder, serve it from there, done.

It works fine, right up until you need to run more than one server, or put your app in a container. That’s when I changed my approach and started using **Supabase Storage buckets** to handle file uploads.

## The problems with local storage

Here’s what kept biting me:

- **Docker containers are ephemeral.** Anything written inside a container disappears when it restarts or gets redeployed. You can mount a volume, but now you’re managing volumes.
- **Multiple server instances can’t share local directories.** If a user uploads a profile picture to instance A, and their next request hits instance B, the image isn’t there.
- **No CDN caching.** Every image request hit my backend directly, using up bandwidth and CPU that should have gone to actual API work.
- **Backups and disk space were my problem.** Uploads quietly fill up the disk, and if the server dies, the files go with it.

All of these come from the same root cause: the server was holding onto state it shouldn’t have. Moving files out made the server **stateless**, and stateless servers are much easier to scale and redeploy.

## The Supabase solution

The new flow looks like this:

1. **Multer** receives the upload and validates it (file type and size).
2. The server uploads the validated file to a **Supabase Storage bucket**.
3. I store the file’s **path** in the database.
4. When the frontend needs the image, it gets a **public URL** (for things like avatars) or a short-lived **signed URL** (for private files).
5. Supabase serves the file through its **built-in CDN**, so my backend never has to stream image bytes again.

### Public vs. private buckets

Supabase gives you two kinds of buckets, and picking the right one matters:

- **Public buckets** are for files anyone can see, like profile pictures or product images. Each file has a permanent public URL.
- **Private buckets** are for files that need access control, like documents or user-only uploads. You generate a **signed URL** that expires after a set time.

## Implementation

Here’s roughly what it looks like in NestJS.

### 1. Validate the upload with Multer

I use memory storage so the file stays in a buffer and never touches the server’s disk:

```ts
import {
  BadRequestException,
  Controller,
  Post,
  Req,
  UploadedFile,
  UseInterceptors,
} from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";
import { memoryStorage } from "multer";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

@Controller("users")
export class UsersController {
  constructor(private readonly storageService: StorageService) {}

  @Post("avatar")
  @UseInterceptors(
    FileInterceptor("file", {
      storage: memoryStorage(),
      limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
      fileFilter: (req, file, cb) => {
        if (!ALLOWED_TYPES.includes(file.mimetype)) {
          return cb(
            new BadRequestException(
              "Only JPEG, PNG or WebP images are allowed",
            ),
            false,
          );
        }
        cb(null, true);
      },
    }),
  )
  uploadAvatar(@UploadedFile() file: Express.Multer.File, @Req() req) {
    return this.storageService.uploadAvatar(req.user.id, file);
  }
}
```

### 2. Upload to Supabase and save the path

```ts
import { randomUUID } from 'crypto';

const EXTENSIONS = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };

async uploadAvatar(userId: string, file: Express.Multer.File) {
  const path = `${userId}/${randomUUID()}.${EXTENSIONS[file.mimetype]}`;

  const { error } = await this.supabase.storage
    .from('avatars')
    .upload(path, file.buffer, { contentType: file.mimetype });

  if (error) throw new InternalServerErrorException('Upload failed');

  await this.prisma.user.update({
    where: { id: userId },
    data: { avatarPath: path },
  });

  const { data } = this.supabase.storage.from('avatars').getPublicUrl(path);
  return { url: data.publicUrl };
}
```

### 3. Signed URLs for private files

For a private bucket, I generate the URL only when someone actually needs the file:

```ts
const { data, error } = await this.supabase.storage
  .from("documents")
  .createSignedUrl(path, 60 * 60); // valid for 1 hour

return data?.signedUrl;
```

### Lessons I learned the hard way

- **Store the path, not the signed URL.** Signed URLs expire. If you save one in the database, every link breaks after an hour. Save the path and generate URLs when you need them.
- **Use random file names.** A UUID avoids collisions and stops people from guessing other users’ file URLs.
- **Keep the service role key on the server.** It bypasses Supabase’s access rules, so it should never end up in frontend code.
- **Don’t fully trust the MIME type.** It comes from the client and can be faked. Multer’s check is a good first filter, but for anything sensitive, also check the file’s actual contents.
- **Clean up old files.** When a user replaces their avatar, delete the old object, or your bucket slowly fills with orphans.

## Trade-offs

It’s not all free wins:

- **Added dependency on Supabase.** If Supabase has an outage, uploads and images go down with it. Wrapping storage in my own `StorageService` helps, since I could swap in S3 or Cloudflare R2 later without touching the rest of the app.
- **Storage and bandwidth costs scale with usage.** The free tier is generous for side projects, but heavy image traffic will cost money eventually.
- **One extra network hop on upload.** The file goes client → server → Supabase. For large files, uploading directly from the client with a signed upload URL can be better.

## The result

With these changes, I went from managing limited disk space and worrying about which server had which file to just handling paths and URLs. My containers became stateless, deployment got simpler, and scaling stopped being scary.

Sometimes the best architecture decision is the one that leaves your server with fewer things to worry about.
