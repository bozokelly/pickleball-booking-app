import { supabase } from '@/lib/supabase';

const requests = new WeakMap<File, string>();

export async function uploadFeedImage(file: File, clubId: string): Promise<string> {
  const requestId = requests.get(file) ?? crypto.randomUUID();
  requests.set(file, requestId);
  const { data, error } = await supabase.functions.invoke('club-media', {
    headers: { 'x-media-club': clubId, 'x-media-request': requestId, 'x-media-kind': 'chat', 'Content-Type': 'application/octet-stream' },
    body: file,
  });
  if (error || typeof data !== 'string' || !data) throw new Error('Could not upload this photo. Try a smaller JPEG or PNG.');
  return data;
}
