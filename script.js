const bankSoal = {

Matematika:[

{
pertanyaan:"Hasil dari 3² + 4² adalah ...",
opsi:["12","25","49","16"],
jawaban:"25",
pembahasan:"3²=9 dan 4²=16 sehingga hasilnya 25."
},

{
pertanyaan:"Nilai x pada 2x + 5 = 17 adalah ...",
opsi:["5","6","7","8"],
jawaban:"6",
pembahasan:"2x=12 maka x=6."
},

{
pertanyaan:"Luas persegi sisi 8 cm adalah ...",
opsi:["16","32","64","80"],
jawaban:"64",
pembahasan:"Luas persegi = sisi × sisi = 8×8=64."
},

{
pertanyaan:"25% dari 200 adalah ...",
opsi:["25","40","50","75"],
jawaban:"50",
pembahasan:"25% × 200 = 50."
},

{
pertanyaan:"Akar kuadrat 144 adalah ...",
opsi:["10","11","12","13"],
jawaban:"12",
pembahasan:"12 × 12 = 144."
}

],

IPA:[

{
pertanyaan:"Organ pernapasan manusia adalah ...",
opsi:["Jantung","Paru-paru","Lambung","Ginjal"],
jawaban:"Paru-paru",
pembahasan:"Organ utama pernapasan adalah paru-paru."
},

{
pertanyaan:"Satuan gaya adalah ...",
opsi:["Joule","Watt","Newton","Volt"],
jawaban:"Newton",
pembahasan:"Satuan gaya dalam SI adalah Newton."
},

{
pertanyaan:"Fotosintesis memerlukan ...",
opsi:["Oksigen","Cahaya matahari","Nitrogen","Karbon"],
jawaban:"Cahaya matahari",
pembahasan:"Fotosintesis membutuhkan cahaya matahari."
},

{
pertanyaan:"Planet terbesar adalah ...",
opsi:["Bumi","Mars","Saturnus","Jupiter"],
jawaban:"Jupiter",
pembahasan:"Jupiter merupakan planet terbesar."
},

{
pertanyaan:"Darah dipompa oleh ...",
opsi:["Paru-paru","Jantung","Hati","Ginjal"],
jawaban:"Jantung",
pembahasan:"Jantung memompa darah ke seluruh tubuh."
}

],

IPS:[

{
pertanyaan:"Ibu kota Jawa Timur adalah ...",
opsi:["Malang","Surabaya","Madiun","Kediri"],
jawaban:"Surabaya",
pembahasan:"Ibu kota Jawa Timur adalah Surabaya."
},

{
pertanyaan:"ASEAN didirikan tahun ...",
opsi:["1967","1945","1970","1955"],
jawaban:"1967",
pembahasan:"ASEAN berdiri pada 8 Agustus 1967."
},

{
pertanyaan:"Negara terluas di dunia adalah ...",
opsi:["AS","Rusia","China","Kanada"],
jawaban:"Rusia",
pembahasan:"Rusia adalah negara terluas di dunia."
},

{
pertanyaan:"Kegiatan menjual ke luar negeri disebut ...",
opsi:["Impor","Produksi","Ekspor","Distribusi"],
jawaban:"Ekspor",
pembahasan:"Ekspor adalah penjualan barang ke luar negeri."
},

{
pertanyaan:"Benua terbesar adalah ...",
opsi:["Afrika","Asia","Amerika","Eropa"],
jawaban:"Asia",
pembahasan:"Asia merupakan benua terbesar."
}

],

"Bahasa Inggris":[

{
pertanyaan:"I ___ a student.",
opsi:["am","is","are","be"],
jawaban:"am",
pembahasan:"Subjek I menggunakan am."
},

{
pertanyaan:"Arti beautiful adalah ...",
opsi:["Besar","Cantik","Tinggi","Kecil"],
jawaban:"Cantik",
pembahasan:"Beautiful berarti cantik."
},

{
pertanyaan:"She ___ to school every day.",
opsi:["go","going","goes","gone"],
jawaban:"goes",
pembahasan:"She menggunakan verb goes."
},

{
pertanyaan:"Sinonim happy adalah ...",
opsi:["Sad","Angry","Glad","Tired"],
jawaban:"Glad",
pembahasan:"Glad berarti senang."
},

{
pertanyaan:"Bentuk lampau eat adalah ...",
opsi:["Eaten","Ate","Eating","Eats"],
jawaban:"Ate",
pembahasan:"Past tense eat adalah ate."
}

],

PPKn:[

{
pertanyaan:"Dasar negara Indonesia adalah ...",
opsi:["UUD 1945","Pancasila","NKRI","Bhinneka"],
jawaban:"Pancasila",
pembahasan:"Pancasila adalah dasar negara Indonesia."
},

{
pertanyaan:"Sila ke-3 berbunyi ...",
opsi:[
"Kemanusiaan",
"Persatuan Indonesia",
"Kerakyatan",
"Keadilan Sosial"
],
jawaban:"Persatuan Indonesia",
pembahasan:"Sila ketiga adalah Persatuan Indonesia."
},

{
pertanyaan:"Lambang sila pertama adalah ...",
opsi:["Beringin","Banteng","Bintang","Padi"],
jawaban:"Bintang",
pembahasan:"Bintang melambangkan sila pertama."
},

{
pertanyaan:"Presiden pertama Indonesia adalah ...",
opsi:["Soeharto","Habibie","Soekarno","Jokowi"],
jawaban:"Soekarno",
pembahasan:"Presiden pertama Indonesia adalah Soekarno."
},

{
pertanyaan:"Lagu kebangsaan Indonesia adalah ...",
opsi:[
"Garuda Pancasila",
"Indonesia Raya",
"Hari Merdeka",
"Satu Nusa"
],
jawaban:"Indonesia Raya",
pembahasan:"Lagu kebangsaan Indonesia adalah Indonesia Raya."
}

],

Informatika:[

{
pertanyaan:"CPU singkatan dari ...",
opsi:[
"Central Processing Unit",
"Computer Program Unit",
"Central Program Utility",
"Computer Utility"
],
jawaban:"Central Processing Unit",
pembahasan:"CPU = Central Processing Unit."
},

{
pertanyaan:"Perangkat input adalah ...",
opsi:["Monitor","Printer","Keyboard","Speaker"],
jawaban:"Keyboard",
pembahasan:"Keyboard digunakan untuk input."
},

{
pertanyaan:"Perangkat output adalah ...",
opsi:["Mouse","Keyboard","Scanner","Monitor"],
jawaban:"Monitor",
pembahasan:"Monitor menampilkan output."
},

{
pertanyaan:"Sistem operasi komputer adalah ...",
opsi:["Word","Windows","Excel","PowerPoint"],
jawaban:"Windows",
pembahasan:"Windows adalah sistem operasi."
},

{
pertanyaan:"Browser digunakan untuk ...",
opsi:[
"Mengetik",
"Menggambar",
"Menjelajah internet",
"Menghitung"
],
jawaban:"Menjelajah internet",
pembahasan:"Browser digunakan untuk membuka website."
}

]

};

let mapelAktif="";
let nomor=0;
let skor=0;
let nilaiMapel = {};

function pilihMapel(mapel){
mapelAktif=mapel;
nomor=0;
skor=0;
tampilkanSoal();
}

function tampilkanSoal(){

let soal=bankSoal[mapelAktif];

document.getElementById("mapel").innerHTML=mapelAktif;

document.getElementById("pertanyaan").innerHTML=
(nomor+1)+". "+soal[nomor].pertanyaan;

let html="";

for(let i=0;i<soal[nomor].opsi.length;i++){

html+=`
<input type="radio"
name="jawaban"
value="${soal[nomor].opsi[i]}">

${soal[nomor].opsi[i]}
<br><br>
`;
}

document.getElementById("opsi").innerHTML=html;
}

function cekJawaban(){

let soal=bankSoal[mapelAktif];

let pilihan=document.querySelector(
'input[name="jawaban"]:checked'
);

if(pilihan){

if(
pilihan.value===soal[nomor].jawaban
){
skor++;
}
}

nomor++;

if(nomor<soal.length){

tampilkanSoal();

}else{

let nilai=(skor/soal.length)*100;

nilaiMapel[mapelAktif] = nilai;

document.getElementById("hasil")
.innerHTML=
`
Nilai ${mapelAktif} : ${nilai}
`;

document.getElementById("pertanyaan")
.innerHTML="🎉 Ujian Selesai";

document.getElementById("opsi")
.innerHTML="";

}
}

function lihatNilai(){

let html =
"<h2>Hasil Semua Mapel</h2>";

let total = 0;
let jumlah = 0;

for(let mapel in nilaiMapel){

html +=
`
<p>
${mapel} : ${nilaiMapel[mapel]}
</p>
`;

total += nilaiMapel[mapel];

jumlah++;

}

let rataRata = 0;

if(jumlah>0){
rataRata = total/jumlah;
}

html +=
`
<hr>

<h3>
Rata-rata :
${rataRata.toFixed(2)}
</h3>
`;

document
.getElementById("semuaNilai")
.innerHTML = html;

};