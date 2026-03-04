# GeekGarden Typescript test

## Requirements

1. NodeJS v25
2. pnpm v10

## Running

```bash
# install packages
pnpm i

# run it!
pnpm start
```

## Section 2 answer

Alur pada kode tersebut bertujuan untuk membuat data Order beserta OrderItems-nya, lalu mengirimkan notifikasi kepada user kalau Order atau pesananya telah dibuat.

Class atau Model seperti `Order`, `OrderItems`, dan `User` memiliki relasi satu sama lain yang dapat memudahkan developer untuk  menelusuri suatu data atau mencari aggregate data. Contoh: developer ingin menghitung jumlah `Order` yang `pending` dari `User` dengan `id` yang diinginkan.

Perbaikan yang dapat dilakukan:

1. class `OrderNotification` harus di import.
2. ubah logic pada baris 23 - 30 dengan memasukan data ke dalam database dengan cara `batchInsert` agar hanya satu koneksi yang terbuat ketika memasukan data 'OrderItems' ke dalam database.
3. Convention Naming untuk penamaan Class atau Model pada model `OrderItems` dapat diubah menjadi `OrderItem`.
4. Dapat ditambahkan block code `try-catch` dengan memanfaatkan `DB::transaction` sehingga jika terjadi error dapat ditangkap errornya dan ditulis ke dalam `log`.