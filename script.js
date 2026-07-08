// 1. Ambil elemen teks
const TextElements = document.querySelectorAll('.rainbow-wave, .monochrome-wave');

TextElements.forEach(element => {
  const text = element.textContent;
  // 2. Kosongkan isi teks aslinya
  element.textContent = '';
  
  // 3. Pecah teks menjadi array per huruf, lalu buatkan tag <span> untuk tiap huruf
  text.split('').forEach((char, index) => {
    const span = document.createElement('span');
  
    // Jika karakternya spasi, gunakan non-breaking space (&nbsp;) agar spasi tidak hilang
    span.textContent = char === ' ' ? '\u00A0' : char;
  
    // RAHASIANYA: Simpan nomor urut huruf sebagai variabel CSS (--i)
    span.style.setProperty('--i', index);
  
    // Masukkan kembali span ke dalam <h1>
    element.appendChild(span);
  });
});