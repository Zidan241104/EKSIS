import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { nama, email, pesan } = req.body || {};

  if (!nama || !email || !pesan) {
    return res.status(400).json({ error: 'Semua field wajib diisi.' });
  }

  const { error } = await supabase
    .from('messages')
    .insert([
      {
        nama: String(nama).trim(),
        email: String(email).trim(),
        pesan: String(pesan).trim(),
      },
    ]);

  if (error) {
    return res.status(500).json({ error: 'Gagal menyimpan pesan ke database.' });
  }

  return res.status(200).json({ ok: true, message: 'Pesan berhasil dikirim.' });
}