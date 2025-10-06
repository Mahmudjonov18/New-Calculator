// Ma'lumotlar bazasi (frontendda)
const ismlar = [
  { ism: "Diyorbek", jins: "Erkak", manosi: "Vatan sohibi, yurt posboni" },
  { ism: "Zuhra", jins: "Ayol", manosi: "Yulduz, go'zallik timsoli" },
  { ism: "Asadbek", jins: "Erkak", manosi: "Sherga o'xshash, jasur" },
  { ism: "Lola", jins: "Ayol", manosi: "Chiroyli gul, bahor ramzi" },
  { ism: "Javohir", jins: "Erkak", manosi: "Qimmatbaho tosh, qadrli shaxs" }
];

function qidir() {
  let ism = document.getElementById("ism").value.trim();
  let natijaDiv = document.getElementById("natija");

  if (!ism) {
    natijaDiv.innerHTML = "<p>Iltimos, ism kiriting.</p>";
    return;
  }

  // Ismni birinchi harfini katta qilamiz
  ism = ism.charAt(0).toUpperCase() + ism.slice(1).toLowerCase();

  let topilgan = ismlar.find(i => i.ism === ism);

  if (topilgan) {
    natijaDiv.innerHTML = `
      <p><strong>${topilgan.ism}</strong> (${topilgan.jins})</p>
      <p>${topilgan.manosi}</p>
    `;
  } else {
    natijaDiv.innerHTML = "<p>Bu ism ma'lumotlar bazasida topilmadi.</p>";
  }
}


