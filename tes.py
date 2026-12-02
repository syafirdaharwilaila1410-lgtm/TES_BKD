#soal no 1
teks = "abc"
hasil = teks.upper()                      # "ABC"
hasil = hasil[::-1]                       # "CBA"
hasil = hasil.lower()                     # "cba"
hasil = "".join([k * 2 for k in hasil])   # "ccbbaa"

print(hasil)

#soal no 2
def max_match(teks, kamus):
    hasil = []
    indeks = 0
    panjang_teks = len(teks)

    while indeks < panjang_teks:
        kata_cocok = None
        
    
        for akhir in range(panjang_teks, indeks, -1):
            potongan = teks[indeks:akhir]
            
            if potongan in kamus:
                kata_cocok = potongan
                break  
        
        
        if kata_cocok:
            hasil.append(kata_cocok)
            indeks += len(kata_cocok)
        else:
            hasil.append(teks[indeks])
            indeks += 1
            
    return hasil

kamus_kata = {"aku", "kamu", "dia", "kami", "kita", "mereka", "anak", "orang", "guru", "murid", "ibu"
              , "ayah", "makan", "minum", "makan", "tidur", "belajar", "bermain", "bekerja", "membaca","menulis","sekolah"
              , "sekolah", "rumah", "kantor", "pasar", "taman", "bola", "buku", "meja", "kursi", "mobil", "motor", "pagi", "siang", "sore", "malam", "pergi", "datang", "pulang"}
kalimat_tanpa_spasi = "akukamudiakamikitamerekaanakorangurumuridibuayahmakanminumtidurbelajarbermainbekerjamembacamenulissekolahrumahkantorpasartamanbolabukumejakursimobilmotorpagisiangsoremalampergidatangpulang"

output = max_match(kalimat_tanpa_spasi, kamus_kata)
print("Hasil pemecahan:", output)


