export interface Testimonial {
  name: string;
  position?: string;
  company?: string;
  quote: string;
  avatar: string;
  rating: number;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "@nadhif_",
    quote: "gila sih kemaren server down mulu pas mabar. terus akhirnya dipindahin ke pterodactyl sama zann. skrg aman santosa bjir ga pusing lagi ngurusin command linux wkwk",
    avatar: "",
    rating: 5
  },
  {
    name: "@kenzo.xyz",
    quote: "aslinya males banget ngerjain daily task yang repetitif, untung dibuatin script bot di mumu player. ditinggal molor juga jalan terus, sumpah ngebantu parah siih",
    avatar: "",
    rating: 5
  },
  {
    name: "@caca.nrd",
    quote: "kmrn minta bikinin web porto yg clean aja gamau yg bnyk animasi lebay. hasilnya beneran rapih banget, trus scrolling nya smooth parah ga bikin pusing",
    avatar: "",
    rating: 5
  },
  {
    name: "@jevon.ar",
    quote: "beli akun ai disini fast respon banget. sempet ada eror dikit pas mau login tapi lgsung dibantuin benerin hari itu juga. harga msh masuk akal lahh",
    avatar: "",
    rating: 5
  },
  {
    name: "@vito_al",
    quote: "beli script lucifernya work 100% cuyy buat gt, tutorial pasangnya juga diajarin sampe bisa run. mantap kang zann",
    avatar: "",
    rating: 5
  },
  {
    name: "@reyhan.z",
    quote: "parahh ngebantu bgt buat setup vps linux dari nol buat server mc komunitas gue. diajak diskusi juga nyambung, harganya termasuk miring lah buat kantong pelajar",
    avatar: "",
    rating: 5
  },
  {
    name: "@dimas.ryd",
    quote: "repeat order udah ke 3 kalinya wkwk. emang paling bener beli paket pro disini gausah pusing mikirin cc, idup lagi langsung dipake nugas.",
    avatar: "",
    rating: 5
  }
];
