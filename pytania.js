var dobre_odpowiedzi = 0;
var zle_odpowiedzi = 0;
var ile_wszystkich = 0;

function pytanie_abcd() {
  // Wczytanie wszystkich <div class="pytanie_abcd">
  var pytania = document.getElementsByClassName("pytanie_abcd");

  literki = [
    '<i class="fa-solid fa-a"></i>',
    '<i class="fa-solid fa-b"></i>',
    '<i class="fa-solid fa-c"></i>',
    '<i class="fa-solid fa-d"></i>',
  ];

  for (var i = 0; i < pytania.length; i++) {
    var opakowanie = document.createElement("div");
    opakowanie.classList.add("opakowanie");

    var odpowiedzi = [
      { text: pytania[i].getAttribute("data-odpprawidlowa"), correct: true },
      { text: pytania[i].getAttribute("data-odpb"), correct: false },
      { text: pytania[i].getAttribute("data-odpc"), correct: false },
      { text: pytania[i].getAttribute("data-odpd"), correct: false },
    ];

    odpowiedzi = shuffleArray(odpowiedzi);

    for (var x = 0; x < 4; x++) {
      var przycisk = document.createElement("button");
      przycisk.innerHTML = literki[x] + odpowiedzi[x].text;
      przycisk.onclick = sprawdz;
      przycisk.setAttribute("data-prawda_falsz_abcd", odpowiedzi[x].correct);

      opakowanie.appendChild(przycisk);
    }

    pytania[i].appendChild(opakowanie);
  }
}

function sprawdz(event) {
  // Zablokowanie możliwości kliknięcia innych przycisków po sprawdzeniu odpowiedzi
  var buttons = event.currentTarget.parentElement.querySelectorAll(
    ".pytanie_abcd button"
  );
  buttons.forEach(function (button) {
    button.disabled = true;
  });

  // Pobranie wartości atrybutu 'data-prawda_falsz' klikniętego przycisku
  var jestPoprawna =
    event.currentTarget.getAttribute("data-prawda_falsz_abcd") === "true";

  // Dodanie odpowiednich klas do przycisków
  if (jestPoprawna) {
    event.currentTarget.classList.add("poprawna");
    dobre_odpowiedzi++;
    aktualizujLicznik();
  } else {
    event.currentTarget.classList.add("niepoprawna");
    zle_odpowiedzi++;
    aktualizujLicznik();

    // Znalezienie i dodanie klasy 'poprawna' do odpowiedzi prawidłowej
    var poprawnaOdpowiedz = event.currentTarget.parentElement.querySelector(
      '[data-prawda_falsz_abcd="true"]'
    );
    if (poprawnaOdpowiedz) {
      poprawnaOdpowiedz.classList.add("poprawna");
    }
  }
}

// Przykładowa funkcja do tasowania tablicy
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function pytanie_prawda_falsz() {
  var pytania = document.getElementsByClassName("pytanie_prawda_falsz");

  for (var i = 0; i < pytania.length; i++) {
    // 1==Prawda | 0==Falsz
    var pf = parseInt(pytania[i].getAttribute("data-pytanie_prawda_falsz"), 10);

    var opakowanie = document.createElement("div");
    opakowanie.classList.add("opakowanie");

    var przycisk_prawda = document.createElement("button");
    przycisk_prawda.innerHTML = '<i class="fa-solid fa-check"></i>Fakt';
    przycisk_prawda.style.backgroundColor = "var(--k-tlo)";
    przycisk_prawda.onclick = wyczysc_styl_inline;

    var przycisk_falsz = document.createElement("button");
    przycisk_falsz.innerHTML = '<i class="fa-solid fa-x"></i> Mit';
    przycisk_falsz.style.backgroundColor = "var(--k-tlo)";
    przycisk_falsz.onclick = wyczysc_styl_inline;

    if (pf === 1) {
      przycisk_prawda.classList.add("poprawna");
      przycisk_falsz.classList.add("niepoprawna");
    } else {
      przycisk_prawda.classList.add("niepoprawna");
      przycisk_falsz.classList.add("poprawna");
    }

    opakowanie.appendChild(przycisk_prawda);
    opakowanie.appendChild(przycisk_falsz);

    pytania[i].appendChild(opakowanie);
  }
}

function wyczysc_styl_inline() {
  this.style = "";

  if (this.classList.contains("poprawna")) {
    dobre_odpowiedzi++;
    aktualizujLicznik();
  } else if (this.classList.contains("niepoprawna")) {
    zle_odpowiedzi++;
    aktualizujLicznik();
  }

  let nastepny = this.nextElementSibling;
  let poprzedni = this.previousElementSibling;

  if (nastepny) {
    nastepny.onclick = null;
  }

  if (poprzedni) {
    poprzedni.onclick = null;
  }
}

function termometr() {
  var termometry = document.getElementsByClassName("pytanie_termometr");

  for (var i = 0; i < termometry.length; i++) {
    var min = parseFloat(termometry[i].getAttribute("data-termometr_min"));
    var max = parseFloat(termometry[i].getAttribute("data-termometr_max"));
    // Pobierz atrybut
    var odp_wartosc_string = termometry[i].getAttribute("data-termometr_odp");

    // Podziel ciąg znaków na dwie liczby
    var odp_wartosci_array = odp_wartosc_string.split(" ").map(function (num) {
      return parseFloat(num);
    });

    // Sprawdź, czy tablica ma jeden element i zdubluj go, jeśli to prawda
    if (odp_wartosci_array.length === 1) {
      odp_wartosci_array.push(odp_wartosci_array[0]);
    }

    var opakowanie = document.createElement("div");
    opakowanie.classList.add("opakowanie");

    var suwak = document.createElement("input");
    suwak.type = "range";
    suwak.min = min;
    suwak.max = max;
    suwak.step = 0.1;
    suwak.id = `suwak_${i}`;
    suwak.value = min; // Ustaw początkową wartość na min

    var tabela = document.createElement("table");
    var wiersz_kreska = document.createElement("tr");
    var wiersz_stopnie = document.createElement("tr");

    for (var x = 0; x <= max - min; x++) {
      var kolumna_myslnik = document.createElement("td");
      kolumna_myslnik.innerHTML = "|";
      wiersz_kreska.appendChild(kolumna_myslnik);

      var kolumna_stopien = document.createElement("td");
      kolumna_stopien.innerHTML = min + x;
      wiersz_stopnie.appendChild(kolumna_stopien);
    }

    tabela.appendChild(wiersz_kreska);
    tabela.appendChild(wiersz_stopnie);

    var przycisk = document.createElement("button");
    przycisk.onclick = (function (
      suwak,
      odp_wartosci_array,
      przycisk,
      opakowanie
    ) {
      return function () {
        sprawdz_termometr(
          suwak.value,
          odp_wartosci_array[0],
          odp_wartosci_array[1],
          przycisk,
          opakowanie
        );
      };
    })(suwak, odp_wartosci_array, przycisk, opakowanie);

    var odp = document.createElement("span");
    odp.innerHTML = '<i class="fa-solid fa-thermometer"></i> Zatwierdź: ';

    var wartosc = document.createElement("span");
    wartosc.id = `wartosc_${i}`;
    wartosc.textContent = parseFloat(suwak.value).toFixed(1).replace(".", ",");

    suwak.addEventListener(
      "input",
      (function (wartosc) {
        return function () {
          var percent = ((this.value - this.min) / (this.max - this.min)) * 100;
          this.style.setProperty("--value", percent + "%");
          wartosc.textContent = parseFloat(this.value)
            .toFixed(1)
            .replace(".", ",");
        };
      })(wartosc)
    );

    przycisk.appendChild(odp);
    przycisk.appendChild(wartosc);

    opakowanie.appendChild(suwak);
    opakowanie.appendChild(tabela);
    opakowanie.appendChild(przycisk);
    termometry[i].appendChild(opakowanie);
  }
}

function sprawdz_termometr(wartosc, lewy, prawy, przycisk, opakowanie) {
  if (przycisk.classList.contains("sprawdzono")) {
    return;
  }

  var wartoscFloat = parseFloat(wartosc);

  // Usuń wszystkie dzieci z opakowania (jeśli istnieją)
  var dzieciOpakowania = opakowanie.children;
  for (var i = dzieciOpakowania.length - 1; i >= 0; i--) {
    if (dzieciOpakowania[i].tagName === "SPAN") {
      opakowanie.removeChild(dzieciOpakowania[i]);
    }
  }

  if (wartoscFloat >= lewy && wartoscFloat <= prawy) {
    przycisk.classList.add("poprawna");
    przycisk.classList.remove("niepoprawna");

    dobre_odpowiedzi++;
    aktualizujLicznik();

    //alert("Poprawna");
  } else {
    przycisk.classList.add("niepoprawna");
    przycisk.classList.remove("poprawna");

    zle_odpowiedzi++;
    aktualizujLicznik();

    var komentarz = document.createElement("span");
    if (lewy == prawy) {
      komentarz.innerHTML = "Poprawna odpowiedź to: " + lewy;
    } else {
      komentarz.innerHTML =
        "Poprawna odpowiedź to: od " + lewy + " do " + prawy;
    }

    opakowanie.appendChild(komentarz);
    //alert("Niepoprawna");
  }

  przycisk.classList.add("sprawdzono");
}

function pytanie_wpisz() {
  var pytania = document.getElementsByClassName("pytanie_wpisz");

  for (var i = 0; i < pytania.length; i++) {
    var odpowiedz = pytania[i].getAttribute("data-wpisz_odp");

    var opakowanie = document.createElement("div");
    opakowanie.classList.add("opakowanie");

    var pole = document.createElement("input");
    pole.type = "text";
    pole.placeholder = "Tutaj wpisz odpowiedź...";
    pole.setAttribute("data-odpowiedz", odpowiedz);

    var przycisk = document.createElement("button");
    przycisk.type = "button";
    przycisk.innerHTML = "Sprawdź";
    przycisk.onclick = function () {
      wpisz_sprawdz(this);
    };

    opakowanie.appendChild(pole);
    opakowanie.appendChild(przycisk);
    pytania[i].appendChild(opakowanie);
  }
}

function wpisz_sprawdz(button) {
  var opakowanie = button.parentElement;
  var pole = opakowanie.querySelector("input");
  var odpowiedz = pole.getAttribute("data-odpowiedz");
  var odpowiedzUzytkownika = pole.value.trim();

  if (odpowiedzUzytkownika.toLowerCase() === odpowiedz.toLowerCase()) {
    pole.classList.add("poprawna");
    pole.disabled = true;
    button.remove();
    pole.style.cursor = "default";

    dobre_odpowiedzi++;
    aktualizujLicznik();
  } else {
    pole.value = "Poprawna odpowiedź: " + odpowiedz;
    pole.classList.add("niepoprawna");
    pole.disabled = true;
    button.remove();
    pole.style.cursor = "default";

    zle_odpowiedzi++;
    aktualizujLicznik();
  }
}

function pytanie_wielokrotne() {
  var pytania = document.getElementsByClassName("pytanie_wielokrotny");

  const alphabet = [
    "a",
    "b",
    "c",
    "d",
    "e",
    "f",
    "g",
    "h",
    "i",
    "j",
    "k",
    "l",
    "m",
    "n",
    "o",
    "p",
    "q",
    "r",
    "s",
    "t",
    "u",
    "v",
    "w",
    "x",
    "y",
    "z",
  ];

  for (var i = 0; i < pytania.length; i++) {
    var odpowiedziString = pytania[i].getAttribute(
      "data-wielokrotny_odpowiedzi"
    );
    var odpowiedziArray = odpowiedziString.split(", ");

    var ilosc_dobrych = parseInt(
      pytania[i].getAttribute("data-wielokrotny_ileprawidlowych")
    );

    var tablica = [];
    for (var x = 0; x < odpowiedziArray.length; x++) {
      var prawda = x < ilosc_dobrych ? 1 : 0;
      tablica.push([odpowiedziArray[x], prawda]);
    }

    tablica = shuffleArray(tablica);
    //console.log(tablica);

    var opakowanie = document.createElement("div");
    opakowanie.classList.add("opakowanie");

    for (var x = 0; x < odpowiedziArray.length; x++) {
      var przycisk = document.createElement("button");
      przycisk.innerHTML =
        '<i class="fa-solid fa-' + alphabet[x] + '"></i>' + tablica[x][0];
      przycisk.classList.add("odpowiedz");
      przycisk.setAttribute("data-prawda", tablica[x][1]);

      // Dodanie funkcji zaznaczania
      przycisk.onclick = function () {
        this.classList.toggle("zaznaczony");
      };

      opakowanie.appendChild(przycisk);
    }

    pytania[i].appendChild(opakowanie);

    var zatwierdz = document.createElement("button");
    zatwierdz.innerHTML =
      '<i class="fa-solid fa-check-double"></i>Zatwierdź odpowiedzi';
    zatwierdz.onclick = function () {
      zatwierdzOdpowiedzi(this.parentNode, this); // Przekazujemy rodzica (pytanie) przycisku zatwierdzenia
    };

    pytania[i].appendChild(zatwierdz);
  }
}

function zatwierdzOdpowiedzi(pytanie, przycisk) {
  var przyciski = pytanie.getElementsByClassName("odpowiedz");

  console.log(this);

  przycisk.onclick = "";

  var ilosc_poprawnych = 0;
  var ilosc_trafionych = 0;
  var ilosc_zlych = 0;

  for (var i = 0; i < przyciski.length; i++) {
    var prawda = parseInt(przyciski[i].getAttribute("data-prawda"));

    if (prawda === 1) {
      przyciski[i].style.borderColor = "var(--zielony)";
      ilosc_poprawnych++;
    } else {
      przyciski[i].style.borderColor = "var(--czerwony)";
    }

    if (przyciski[i].classList.contains("zaznaczony")) {
      if (prawda === 1) {
        przyciski[i].classList.add("poprawna");
        ilosc_trafionych++;
      } else {
        przyciski[i].classList.add("niepoprawna");
        ilosc_zlych++;
      }
    }
  }

  //console.log("Liczba poprawnych odpowiedzi:", ilosc_poprawnych);
  //console.log("Liczba trafionych odpowiedzi:", ilosc_trafionych);
  //console.log("Liczba złych odpowiedzi:", ilosc_zlych);

  // Dodajemy komunikat wyniku do opakowania
  var komunikat = document.createElement("span");
  if (ilosc_zlych === 0 && ilosc_poprawnych === ilosc_trafionych) {
    komunikat.innerHTML = "Wszystko zaznaczono poprawnie!";
    przycisk.classList.add("poprawna");

    dobre_odpowiedzi++;
    aktualizujLicznik();
  } else {
    przycisk.classList.add("pol_na_pol");
    komunikat.innerHTML =
      "Ilość trafionych: " +
      ilosc_trafionych +
      "/" +
      ilosc_poprawnych +
      ", Ilość złych: " +
      ilosc_zlych;

    zle_odpowiedzi++;
    aktualizujLicznik();
  }

  pytanie.appendChild(komunikat); // Dodajemy komunikat do rodzica przycisku "Zatwierdź"
}

function powtorz_strone() {
  var klasy = [
    "pytanie_abcd",
    "pytanie_prawda_falsz",
    "pytanie_termometr",
    "pytanie_wpisz",
    "pytanie_wielokrotny",
  ];

  var wszystkie_zadania = [];

  var naglowek = document.getElementsByTagName("h1");
  if (naglowek.length > 0) {
    naglowek = naglowek[0].innerText;
  }

  // Pobierz wszystkie elementy dla każdej klasy i dodaj ich kopie do tablicy wszystkie_zadania
  klasy.forEach(function (klasa) {
    var elementy = document.getElementsByClassName(klasa);
    Array.from(elementy).forEach(function (element) {
      wszystkie_zadania.push(element.cloneNode(true));
    });
  });

  // Jeśli są jakieś zadania, dodaj przycisk do notatki
  if (wszystkie_zadania.length > 0) {
    var przycisk = document.createElement("a");
    przycisk.className = "przycisk";
    przycisk.innerHTML =
      '<i class="fa-solid fa-list-check"></i> Powtórz zadania!';
    przycisk.onclick = function () {
      pokaz_zadania(wszystkie_zadania, przycisk, naglowek);
    };

    aktualizujLicznik();

    var tekst_wyniku = document.getElementById("tekst_wyniku");
    if (tekst_wyniku) {
      tekst_wyniku.appendChild(przycisk);
    } else {
      var notatka = document.getElementsByClassName("notatka");
      notatka[0].appendChild(przycisk);
    }
  }
}

function pokaz_zadania(wszystkie_zadania, przycisk_z_notatki, naglowek) {
  przycisk_z_notatki.innerHTML =
    "Aby wykonać sprawdzenie jeszcze raz należy ponownie załadować stronę.";
  var pole_zadan = document.getElementById("powtorz");

  console.log(wszystkie_zadania.length);

  var tytul = document.createElement("h1");
  tytul.innerHTML = "Powtórzenie: " + naglowek;

  pole_zadan.appendChild(tytul);

  var licznik = document.createElement("p");
  licznik.innerHTML = "Zadań do powtórzenia: " + wszystkie_zadania.length;

  pole_zadan.appendChild(licznik);

  wszystkie_zadania.forEach(function (element) {
    pole_zadan.appendChild(element);
  });

  var notatka = document.getElementsByClassName("notatka");
  if (notatka.length > 0) {
    notatka[0].innerHTML = "";
  }

  aktualizujLicznik();

  pytanie_abcd();
  pytanie_prawda_falsz();
  termometr();
  pytanie_wpisz();
  pytanie_wielokrotne();

  wczytaj_pojecia();

  var przycisk = document.createElement("a");
  przycisk.className = "przycisk";
  przycisk.innerHTML =
    '<i class="fa-solid fa-rotate-left"></i> Powrót do przeglądanej notatki';

  przycisk.onclick = function () {
    pole_zadan.innerHTML = ""; // Wyczyść pole_zadan
    odswiez_notatke();
  };

  pole_zadan.appendChild(przycisk); // Dodaj przycisk do pole_zadan

  var nastepna_notatka = document.createElement("a");
  nastepna_notatka.className = "przycisk";
  nastepna_notatka.innerHTML =
    '<i class="fa-solid fa-arrow-right"></i> Przejdź do następnej notatki';
  nastepna_notatka.onclick = znajdz_nastepna_notatke;

  pole_zadan.appendChild(nastepna_notatka);
}

function fiszki() {
  var fiszki = document.getElementsByClassName("fiszka");

  //console.log(fiszki.length);
  for (var i = 0; i < fiszki.length; i++) {
    //console.log("Witamy w pętli");

    var lewy = document.createElement("div");
    lewy.innerHTML = fiszki[i].getAttribute("data-fiszka-przod");

    fiszki[i].appendChild(lewy);

    var prawy = document.createElement("div");
    prawy.onclick = odmaz;
    prawy.innerHTML = fiszki[i].getAttribute("data-fiszka-tyl");

    fiszki[i].appendChild(prawy);
  }
}

function odmaz() {
  //console.log(this.style.color);

  if (this.style.color != "var(--kolor-tekstu)") {
    this.style =
      '  font-family: "Roboto", sans-serif; text-transform: none; transform: none; transform: none; color: var(--kolor-tekstu); text-shadow: none; z-index: 2;';
  } else {
    this.style = "";
  }
}

function aktualizujLicznik() {
  var licznik = document.getElementById("licznik_wyniku");

  if (licznik) {
    // aktualizacja licznika tekstowego
    let ul = document.querySelector("#licznik_wyniku ul");
    ul.innerHTML = `<li>Niewypełnione: ${ile_wszystkich - dobre_odpowiedzi - zle_odpowiedzi
      }</li><li>Poprawne: ${dobre_odpowiedzi}</li><li>Błędne: ${zle_odpowiedzi}</li>`;

    // aktualizacja wykresu
    if (wynikChart) {
      wynikChart.data.datasets[0].data = [
        dobre_odpowiedzi,
        zle_odpowiedzi,
        ile_wszystkich - dobre_odpowiedzi - zle_odpowiedzi,
      ];
      wynikChart.update();
    }
  } else {
    var notatka = document.getElementsByClassName("notatka");
    if (notatka.length > 0) {
      // licznik tekstowy
      licznik = document.createElement("div");
      licznik.id = "licznik_wyniku";

      tekst = document.createElement("div");
      tekst.id = "tekst_wyniku";
      tekst.innerHTML =
        "<h2>Podsumowanie</h2>" +
        `<ul><li>Niewypełnione: ${ile_wszystkich - dobre_odpowiedzi - zle_odpowiedzi
        }</li><li>Poprawne: ${dobre_odpowiedzi}</li><li>Błędne: ${zle_odpowiedzi}</li></ul>`;
      licznik.appendChild(tekst);

      // kontener <canvas> na wykres
      var canvas = document.createElement("canvas");
      canvas.id = "wynikChart";
      canvas.style.maxWidth = "12rem";
      licznik.appendChild(canvas);

      notatka[0].appendChild(licznik);

      // inicjalizacja wykresu Chart.js
      var ctx = canvas.getContext("2d");

      const centerTextPlugin = {
        id: "centerText",
        afterDraw(chart) {
          const {
            ctx,
            chartArea: { width, height },
          } = chart;

          var percent = Math.round((dobre_odpowiedzi / ile_wszystkich) * 100);

          ctx.save();
          ctx.font = "2rem sans-serif";
          ctx.fillStyle = "#EC1F25";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(percent + "%", width / 2, height / 2);
          ctx.restore();
        },
      };

      wynikChart = new Chart(ctx, {
        type: "doughnut",
        data: {
          labels: ["Poprawne", "Błędne", "Niewypełnione"],
          datasets: [
            {
              data: [
                dobre_odpowiedzi,
                zle_odpowiedzi,
                ile_wszystkich - dobre_odpowiedzi - zle_odpowiedzi,
              ],
              backgroundColor: ["#245B3A", "#B8171C", "#eeeeee"],
            },
          ],
        },
        options: {
          responsive: false,
          maintainAspectRatio: true,
          plugins: {
            legend: {
              display: false,
            },
            tooltip: {
              enabled: false,
            },
          },
        },
        plugins: [centerTextPlugin],
      });
    }
  }

  sprawdz_koniec_gry()
}

function sprawdz_koniec_gry() {
  // Nie pokazuj nic, dopóki nie padły odpowiedzi na wszystkie pytania
  if (ile_wszystkich === 0) return;
  if (dobre_odpowiedzi + zle_odpowiedzi < ile_wszystkich) return;

  var licznik = document.getElementById("notatka");
  if (!licznik) return;

  // Jeden div na komunikat (bez duplikatów)
  var komunikat = document.getElementById("komunikat_koncowy");
  if (!komunikat) {
    komunikat = document.createElement("div");
    komunikat.id = "komunikat_koncowy";
    licznik.appendChild(komunikat);
  }

  var wynik = dobre_odpowiedzi + "/" + ile_wszystkich;

  if (dobre_odpowiedzi === ile_wszystkich) {
    // SCENARIUSZ 1: wszystko poprawnie
    komunikat.className = "sukces";
    komunikat.innerHTML = '<p class="s_wynik">' + wynik + '</p> <p class="s_tekst">Możesz pokazać ten ekran wolontariuszowi i wylosować swoją nagrodę!</p>';
  } else {
    // SCENARIUSZ 2: cokolwiek innego
    komunikat.className = "porazka";
    komunikat.innerHTML = '<p class="p_wynik">' + wynik + '</p> <p class="p_tekst">Nie udało się może następnym razem.</p>';
  }

  document
    .querySelectorAll(
      ".pytanie_abcd, .pytanie_prawda_falsz, .pytanie_termometr, .pytanie_wpisz, .pytanie_wielokrotny"
    )
    .forEach(function (p) {
      p.style.display = "none";
    });

}

function wczytaj_wszystkie_zadania_powtorzenie() {
  //console.log("wczytuje wszystkie zadania!");
  dobre_odpowiedzi = 0;
  zle_odpowiedzi = 0;

  // Liczba wszystkich zadań
  ile_wszystkich = document.querySelectorAll(
    ".pytanie_abcd, .pytanie_prawda_falsz, .pytanie_termometr, .pytanie_wpisz, .pytanie_wielokrotny"
  ).length;

  //powtorzenie
  powtorz_strone();

  // Pytania
  pytanie_abcd();
  pytanie_prawda_falsz();
  termometr();
  pytanie_wpisz();
  pytanie_wielokrotne();
  fiszki();
}


function start_gry() {
  ile_wszystkich = document.querySelectorAll(
    ".pytanie_abcd, .pytanie_prawda_falsz, .pytanie_termometr, .pytanie_wpisz, .pytanie_wielokrotny"
  ).length;

  pytanie_prawda_falsz();
  pytanie_abcd();
  termometr();
  pytanie_wpisz();
  pytanie_wielokrotne();
}