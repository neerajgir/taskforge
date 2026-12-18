"use server"

import { put } from "@vercel/blob"

import { requireSession } from "@/lib/session"

const allowedTypes = ["image/png", "image/jpeg", "image/svg+xml"]
const maxBytes = 1024 * 1024

export type UploadImageResult = {
  url?: string
  error?: string
}

export async function uploadImage(
  formData: FormData
): Promise<UploadImageResult> {
  const session = await requireSession()

  const file = formData.get("file")
  if (!(file instanceof File) || file.size === 0) {
    return { error: "Choose an image to upload." }
  }
  if (!allowedTypes.includes(file.type)) {
    return { error: "Use a PNG, JPG or SVG image." }
  }
  if (file.size > maxBytes) {
    return { error: "Images can be up to 1 MB." }
  }

  const blob = await put(`uploads/${session.user.id}/${file.name}`, file, {
    access: "public",
    addRandomSuffix: true,
  })

  return { url: blob.url }
}