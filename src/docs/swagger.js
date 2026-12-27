const schemas = require('../middleware/schemas');

const contoh = { date: '2027-01-10', email: 'user@setirku.com', password: 'rahasia123', integer: 1, string: 'teks' };

const body = (nama, partial = false) => {
  const properties = {};
  const required = [];
  for (const [field, [tipe, wajib, pilihan]] of Object.entries(schemas[nama])) {
    const jam = field === 'jamSelesai' ? '10:00' : '09:00';
    properties[field] = {
      type: tipe === 'integer' ? 'integer' : 'string',
      example: pilihan ? pilihan[0] : tipe === 'time' ? jam : contoh[tipe],
      ...(pilihan && { enum: pilihan }),
    };
    if (wajib && !partial) required.push(field);
  }
  return {
    required: true,
    content: { 'application/json': { schema: { type: 'object', properties, ...(required.length && { required }) } } },
  };
};

const teks = { type: 'string' };
const angka = { type: 'integer' };
const obj = (properties) => ({ type: 'object', properties });

// Bentuk data satu entitas di response
const relasi = {
  siswa: ['paket'],
  jadwal: ['siswa', 'instruktur', 'kendaraan'],
  pembayaran: ['siswa'],
};
const model = (nama, denganRelasi = false) => {
  const properties = { id: angka };
  for (const [field, [tipe, , pilihan]] of Object.entries(schemas[nama])) {
    properties[field] = { type: tipe === 'integer' ? 'integer' : 'string', ...(pilihan && { enum: pilihan }) };
  }
  properties.createdAt = { type: 'string', format: 'date-time' };
  properties.updatedAt = { type: 'string', format: 'date-time' };
  if (denganRelasi) for (const r of relasi[nama] || []) properties[r] = model(r);
  return obj(properties);
};

const ket = {
  200: 'Berhasil', 201: 'Data dibuat', 400: 'Validasi gagal', 401: 'Tidak terautentikasi',
  403: 'Akses ditolak', 404: 'Tidak ditemukan', 409: 'Konflik data',
};
const json = (description, properties) => ({
  description,
  content: { 'application/json': { schema: obj(properties) } },
});

// sukses = isi response selain "success"
const balasan = (kodeSukses, sukses, ...gagal) => ({
  [kodeSukses]: json(ket[kodeSukses], { success: { type: 'boolean', example: true }, ...sukses }),
  ...Object.fromEntries(gagal.map((k) => [k, json(ket[k], {
    success: { type: 'boolean', example: false },
    message: { type: 'string', example: ket[k] },
    ...(k === 400 && { errors: { type: 'array', items: teks } }),
  })])),
});

const pesan = { message: teks };
const token = { data: obj({ accessToken: teks, refreshToken: teks }) };
const akun = { data: obj({ id: angka, nama: teks, email: teks, role: teks }) };

const paths = {
  '/api/auth/register': { post: { tags: ['Auth'], security: [], requestBody: body('register'), responses: balasan(201, akun, 400, 409) } },
  '/api/auth/login': { post: { tags: ['Auth'], security: [], requestBody: body('login'), responses: balasan(200, token, 400, 401) } },
  '/api/auth/refresh': { post: { tags: ['Auth'], security: [], requestBody: body('refresh'), responses: balasan(200, token, 400, 401) } },
  '/api/auth/logout': { post: { tags: ['Auth'], responses: balasan(200, pesan, 401) } },
};

const id = [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }];
const query = ['search', 'page', 'limit'].map((name) => ({
  name, in: 'query', schema: { type: name === 'search' ? 'string' : 'integer' },
}));

for (const nama of ['paket', 'siswa', 'instruktur', 'kendaraan', 'jadwal', 'pembayaran']) {
  const tags = [nama];
  const satu = { data: model(nama) };
  const lengkap = { data: model(nama, true) };
  const daftar = {
    data: { type: 'array', items: model(nama, true) },
    pagination: obj({ page: angka, limit: angka, total: angka }),
  };
  paths[`/api/${nama}`] = {
    get: { tags, parameters: query, responses: balasan(200, daftar, 401) },
    post: { tags, requestBody: body(nama), responses: balasan(201, satu, 400, 401, 403, 409) },
  };
  paths[`/api/${nama}/{id}`] = {
    get: { tags, parameters: id, responses: balasan(200, lengkap, 401, 404) },
    put: { tags, parameters: id, requestBody: body(nama, true), responses: balasan(200, lengkap, 400, 401, 403, 404, 409) },
    delete: { tags, parameters: id, responses: balasan(200, pesan, 401, 403, 404, 409) },
  };
}

exports.spec = {
  openapi: '3.0.0',
  info: { title: 'SetirKu API', version: '1.0.0' },
  components: { securitySchemes: { bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' } } },
  security: [{ bearerAuth: [] }],
  paths,
};

// Swagger UI dimuat dari CDN agar aman saat di-deploy ke Vercel
exports.html = `<!DOCTYPE html>
<html><head><meta charset="utf-8"><title>SetirKu API</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swagger-ui-dist@5.17.14/swagger-ui.css"></head>
<body><div id="ui"></div>
<script src="https://cdn.jsdelivr.net/npm/swagger-ui-dist@5.17.14/swagger-ui-bundle.js"></script>
<script>SwaggerUIBundle({ url: '/api-docs.json', dom_id: '#ui', persistAuthorization: true });</script>
</body></html>`;
