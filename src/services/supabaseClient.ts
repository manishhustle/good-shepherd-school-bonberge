import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim() || '';
const SUPABASE_ANON_KEY =
  (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim() || '';

export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: {
        persistSession: false,
      },
    })
  : null;

export type StorageBucketName = 'school-media' | 'admissions-docs';

const ALLOWED_IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif']);
const ALLOWED_DOC_TYPES = new Set(['application/pdf', 'image/jpeg', 'image/png']);

/**
 * Validates and uploads a file to Supabase Storage (`school-media` or `admissions-docs`).
 * Returns a public URL (for `school-media`) or storage path / signed URL (for `admissions-docs`).
 */
export async function uploadToSupabaseStorage(
  bucket: StorageBucketName,
  file: File,
  folder = ''
): Promise<{ ok: true; url: string; path: string } | { ok: false; error: string }> {
  const isMedia = bucket === 'school-media';
  const maxBytes = isMedia ? 10 * 1024 * 1024 : 5 * 1024 * 1024;
  if (file.size > maxBytes) {
    return {
      ok: false,
      error: isMedia
        ? 'File must be under 10 MB.'
        : 'Applicant document must be under 5 MB (PDF, JPG, or PNG).',
    };
  }

  const allowed = isMedia
    ? new Set([...ALLOWED_IMAGE_TYPES, 'application/pdf'])
    : ALLOWED_DOC_TYPES;
  if (file.type && !allowed.has(file.type)) {
    return {
      ok: false,
      error: isMedia
        ? 'Supported formats: JPG, PNG, WebP, GIF, or PDF.'
        : 'Supported formats: PDF, JPG, or PNG.',
    };
  }

  if (!supabase) {
    return { ok: false, error: 'Supabase storage is not configured yet.' };
  }

  const safeExt = (file.name.split('.').pop() || 'bin').replace(/[^a-zA-Z0-9]/g, '').slice(0, 8);
  const cleanFolder = folder.replace(/[^a-zA-Z0-9/_-]/g, '').replace(/^\/+|\/+$/g, '');
  const uniqueName = `${Date.now()}-${Math.random().toString(36).slice(2, 10)}.${safeExt}`;
  const objectPath = cleanFolder ? `${cleanFolder}/${uniqueName}` : uniqueName;

  const { error } = await supabase.storage.from(bucket).upload(objectPath, file, {
    upsert: false,
    contentType: file.type || undefined,
  });

  if (error) {
    return { ok: false, error: error.message || 'Upload failed.' };
  }

  if (isMedia) {
    const { data } = supabase.storage.from(bucket).getPublicUrl(objectPath);
    return { ok: true, url: data.publicUrl, path: objectPath };
  }

  // Private bucket (`admissions-docs`): return short-lived signed URL when allowed, else path
  const { data: signed } = await supabase.storage
    .from(bucket)
    .createSignedUrl(objectPath, 60 * 60 * 24 * 7);
  return { ok: true, url: signed?.signedUrl || objectPath, path: objectPath };
}
