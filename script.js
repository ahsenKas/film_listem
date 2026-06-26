let sayac = 0;

function guncelle() {
  document.querySelector("#sayac").textContent = "Toplam Film: " + sayac;
}
function ekle() {
  let film_adi = document.querySelector("#film_adi").value;

  if (film_adi == "") {
    alert("Film adı kısmı boş bırakılamaz");

    return;
  }
  let li = document.createElement("li");

  let tarih = new Date().toLocaleString();

  li.textContent = film_adi + "  " + tarih;

  document.getElementById("liste").appendChild(li);

  document.querySelector("#film_adi").value = "";

  sayac++;
  guncelle();

  let button = document.createElement("button");
  li.appendChild(button);
  button.innerText = "Sil";
  button.addEventListener("click", silme);

  function silme(event) {
    event.target.parentElement.remove();
    sayac--;
    guncelle();
  }

  let button2 = document.createElement("button");
  li.appendChild(button2);
  button2.textContent = "izlendi";

  button2.addEventListener("click", function (event) {
    let li = event.target.parentElement;

    document.querySelector("#izlenenListe").appendChild(li);

    li.classList.add("izlendi");
  });
}

function temizle() {
  document.querySelector("#liste").innerHTML = "";
  document.querySelector("#izlenenListe").innerHTML = "";

  sayac = 0;
  guncelle();
}
