export const IMPORT_FIELD_MAPPINGS: Record<string, string[]> = {
  date: ['date', 'tanggal', 'waktu', 'created_at', 'transaction_date'],
  productId: ['product_id', 'id_produk', 'kode_barang', 'sku'],
  productName: ['product_name', 'nama_produk', 'item', 'barang'],
  quantity: ['quantity', 'qty', 'jumlah', 'kuantitas'],
  price: ['price', 'harga', 'unit_price', 'harga_satuan'],
  cost: ['cost', 'modal', 'hpp'],
  total: ['total', 'jumlah_total', 'subtotal']
};
