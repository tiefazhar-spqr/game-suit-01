// Latihan Membuat Games Suit JPN

const pilihan = ["kertas", "batu", "gunting"];
let skorPemain = 0;
let skorKomputer = 0;
let ronde = 1;
const totalRonde = 3;

alert(`PERMAINAN GUNTING, BATU, KERTAS \n \n untuk bermain silakan masukkan: \n 1. gunting, \n 2. batu, \n 3. kertas \n \n total ronde: ${totalRonde}`);
while (ronde <= totalRonde) {
    let input = prompt(`
        ===== Ronde ${ronde} ===== \n \n Skor pemain : ${skorPemain} \n Skor komputer : ${skorKomputer} \n \n pilih salah satunya : \n 1. gunting \n 2. kertas \n 3. batu`);

        if(input === null) {
            if(confirm(`apa Anda yakin ingin keluar dari Game?`)) {
                alert(`terima kasih sudah bermain, see you next time!`)
                break;
            } else {
                continue;
            }
        }

        if(!pilihan.includes(input)) {
            alert(`kamu tidak boleh memasukkan selain gunting, batu dan kertas`);
            continue;
        }

        input = input.toLowerCase().trim();

        const pilihanKomputer = pilihan[Math.floor(Math.random() * 3)];

        let hasil = '';
        let detailPertandingan = `player memilih ${input}, komputer memilih : ${pilihanKomputer}`

        if(input === pilihanKomputer) {
            hasil === ` Kamu dan Komputer Seri `
            detailPertandingan += hasil

        }else if(
            (input === "batu" && pilihanKomputer === "gunting") ||
            (input === "kertas" && pilihanKomputer === "batu") ||
            (input === "gunting" && pilihanKomputer === "kertas")
        ) {
            hasil += ` kamu menang dan komputer kalah `;
            skorPemain++
            detailPertandingan += hasil;

        }else {
            hasil += ` kamu kalah dan komputer menang `
            skorKomputer++
            detailPertandingan += hasil;

        }

        alert(detailPertandingan)

        const sisaRonde = totalRonde - ronde;

        if(skorPemain > totalRonde + sisaRonde) {
            alert(`kamu menang dengan skor ${skorPemain} dan komputer kalah dengan skor ${skorKomputer}`)
        } else if(skorKomputer > totalRonde + sisaRonde) {
            alert(`kamu kalah dengan skor ${skorPemain} dan komputer menang dengan skor ${skorKomputer} `)
        }

        ronde++

        // if(confirm(`apakah Anda ingin  lanjut bermain ??`)) {
        //     continue;
        // } else {
        //     break;
        // }
}

let hasilAkhir = `
====================
    HASIL AKHIR
====================

SKOR DETAIL : 
pemain : ${skorPemain} Kemenangan
komputer : ${skorKomputer} Kemenangan
seri : ${totalRonde-skorPemain-skorKomputer}
`;

if(skorPemain > skorKomputer) {
    hasilAkhir += "Selamat pemain pemenangnya"
} else if (skorKomputer > skorPemain) {
    hasilAkhir += "Selamat komputer pemenangnya"
} else {
    hasilAkhir += "Hasilnya seri, silakan dicoba kembali"
}

const seri = totalRonde-skorPemain-skorKomputer

if(!seri){
    alert(hasilAkhir)
}




 