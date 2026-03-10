const datauser = {
    nama: "qeis",
    umur: "16"
};

const datakontak = {
    email: "qeis@gmail.com",
    kota: "bandung"
};

const datalengkap = {...datauser, ...datakontak};

console.log(datalengkap);