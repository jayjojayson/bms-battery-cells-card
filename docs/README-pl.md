[![hacs_badge](https://img.shields.io/badge/HACS-Default%20✔-brightgreen.svg)](https://github.com/hacs/plugin)
[![HACS validation](https://img.shields.io/github/actions/workflow/status/jayjojayson/bms-battery-cells-card/validate.yml?label=HACS%20Validation)](https://github.com/jayjojayson/bms-battery-cells-card/actions?query=workflow%3Avalidate)
[![GitHub release](https://img.shields.io/github/release/jayjojayson/bms-battery-cells-card?include_prereleases=&sort=semver&color=blue)](https://github.com/jayjojayson/bms-battery-cells-card/releases/)
![Downloads](https://img.shields.io/github/downloads/jayjojayson/bms-battery-cells-card/total?label=Downloads&color=blue)
[![README English](https://img.shields.io/badge/README-Eng-orange)](https://github.com/jayjojayson/bms-battery-cells-card/blob/main/README.md)
[![README Deutsch](https://img.shields.io/badge/README-DE-orange)](https://github.com/jayjojayson/bms-battery-cells-card/blob/main/docs/README-de.md)
[![Support](https://img.shields.io/badge/%20-Support%20Me-steelblue?style=flat&logo=paypal&logoColor=white)](https://www.paypal.me/quadFlyerFW)
[![stars](https://img.shields.io/github/stars/jayjojayson/bms-battery-cells-card)](https://github.com/jayjojayson/bms-battery-cells-card/stargazers)

# BMS Battery Cells Card

Wizualizacja napięć poszczególnych ogniw magazynu energii (BMS)

Karta 🔋 **BMS Battery Cells Card** to niestandardowa karta Lovelace do wizualizacji napięć poszczególnych ogniw akumulatora / magazynu energii (BMS). Zapewnia przejrzysty podgląd stanu wszystkich ogniw, w tym wartości min./max. oraz status balansowania.

Kartę można w pełni skonfigurować z poziomu edytora wizualnego w interfejsie.
Wymagasz odpowiednich encji z systemu BMS (np. Victron, JK-BMS, Daly, Seplos, JBD), które udostępniają napięcia ogniw w Home Assistantcie.
Zwykłe akumulatory (np. AGM i podobne 12 V, 24 V lub 48 V) również działają, o ile masz w Home Assistantcie odpowiednie encje.

Obsługiwane języki karty to angielski, niemiecki, francuski, grecki, hiszpański oraz polski. Jeśli potrzebujesz także innych języków, daj znać.

Jeśli podoba Ci się ta karta, będę bardzo wdzięczny za gwiazdkę ⭐. Dzięki 🤗

## Funkcje

### 🔋 **Wizualizacje i układy**

- **Napięcia poszczególnych ogniw:** słupki z dynamicznymi progami kolorów (Min/Max/Średnia)
- **Wiele trybów układu:**
  - 📏 **Widok standardowy:** klasyczna wizualizacja słupkowa
  - 📋 **Widok tabeli:** kompaktowa siatka pokazująca tylko wartości liczbowe (bez słupków)
  - 📃 **Widok listy:** układ poziomy przypominający listę
  - 🎛️ **Widok szczegółowy:** pełny panel diagnostyczny BMS
  - 📦 **Widok baterii:** akumulator w perspektywie jako stojąca szafa lub leżąca skrzynia, z poziomem naładowania ogniw i animowanym balansowaniem
- **Tryb kompaktowy:** opcja ukrycia słupków i wyświetlenia wyłącznie statystyk w nagłówku
- **Animacje:** animacje ładowania (pobór mocy) i rozładowywania (odawanie mocy) na słupkach ogniw

### 📈 **Widok szczegółowy (opcjonalny)**

- **Wbudowane wykresy:** wykresy historii na żywo dla **Napięcia całkowitego** oraz **Delty ogniw** (z użyciem Chart.js)
- **Rozszerzone parametry BMS:** wyświetlanie **SoH**, **Liczby cykli**, **Pojemności** (Ah) oraz **Temperatury MOS**
- **Pozostała pojemność:** automatyczne wyliczanie na podstawie amperogodzin i SoC
- **Lista ogniw:** szczegółowa tabela napięć wszystkich ogniw wraz z indywidualnym statusem balansowania
- **Widok hybrydowy:** opcja wyświetlenia standardowych słupków ogniw _wewnątrz_ widoku szczegółowego

### ⚡ **Sterowanie BMS i elementy interaktywne**

- **Interaktywne przełączniki statusu:** przełączanie **Ładowania**, **Rozładowywania** i **Balansowania** bezpośrednio z karty (obsługuje encje `switch`, `input_boolean` oraz `input_select`)
- **Niestandardowa logika stanów:** definiowanie własnych wartości dla stanów „Wł.” i „Wył.” (np. `True`/`False`, `On`/`Off`)
- **Przełącznik balansowania:** dla BMS-ów takich jak Seplos, TDT BMS, Daly czy JBD
- **Czujnik balansowania:** zdefiniowanie czujnika balansowania dla każdego ogniwa (np. w JK-BMS)
- **Akcje kliknięcia:** kliknięcie czujników, wykresów lub ogniw otwiera okno „Więcej informacji” w Home Assistantcie

### 📉 **Statystyki i monitoring**

- **Statystyki w czasie rzeczywistym:** napięcie całkowite, prąd, moc (W) oraz temperatura
- **Inteligentne obliczanie delty:** automatycznie wylicza różnicę między ogniwem min. i max. (lub korzysta z encji zewnętrznej)
- **Wskaźniki Min/Max:** wizualne wyróżnienie ogniw o najwyższym i najniższym napięciu
- **Średnie napięcie:** opcja wyświetlenia wyliczonego średniego napięcia ogniwa

### ⚙️ **Konfiguracja i personalizacja**

- **Edytor w interfejsie:** pełna konfiguracja z poziomu edytora Home Assistanta (bez konieczności pisania YAML-a)
- **Progi:** regulowane napięcie minimalne i maksymalne do skalowania kolorów
- **Poprawki wizualne:** opcje grubszego obramowania, ukrywania wartości w nagłówku i wiele innych

<img width="48%" height="auto" alt="image" src="https://github.com/jayjojayson/bms-battery-cells-card/blob/main/docs/bms-battery-cells-card.png" /> <img width="48%" height="auto" alt="image" src="https://github.com/jayjojayson/bms-battery-cells-card/blob/main/docs/bms-battery-cells-card2.png" />  
<img width="96%" height="auto" alt="image" src="https://github.com/jayjojayson/bms-battery-cells-card/blob/main/docs/bms-battery-cells-card_big.png" />
<img width="48%" height="auto" alt="image" src="https://github.com/jayjojayson/bms-battery-cells-card/blob/main/docs/bms-battery-cells-card-compact-2.png" /> <img width="48%" height="auto" alt="image" src="https://github.com/jayjojayson/bms-battery-cells-card/blob/main/docs/bms-battery-cells-card-compact.png" />  
<img width="48%" height="auto" alt="image" src="https://github.com/jayjojayson/bms-battery-cells-card/blob/main/docs/bms-battery-cells-card_one_cell.png" /> <img width="48%" height="auto" alt="image" src="https://github.com/jayjojayson/bms-battery-cells-card/blob/main/docs/bms-battery-cells-card-ani.gif" />

---

widok szczegółowy:

<img width="96%" height="auto" alt="image" src="https://github.com/jayjojayson/bms-battery-cells-card/blob/main/docs/bms-battery-cells-card-detailed-view.png" />

---

widok baterii (przykładowe dane):

<img width="96%" height="auto" alt="image" src="https://github.com/jayjojayson/bms-battery-cells-card/blob/main/docs/bms-battery-cells-card-battery-view.png" />

---

## Instalacja

### HACS (zalecane)

- Dodaj repozytorium GitHub przez poniższy przycisk w Home Assistantcie.

  [![Open your Home Assistant instance and open a repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=jayjojayson&repository=bms-battery-cells-card&category=plugin)

- Karta „BMS Battery Cells Card” powinna być teraz dostępna w HACS. Kliknij **INSTALL**.
- Zasób zostanie automatycznie dodany do konfiguracji Lovelace.

<details>
  <summary> <b>Instalacja ręczna przez HACS</b></summary>

### Instalacja ręczna przez HACS

Otwórz HACS w Home Assistantcie.

- Przejdź do sekcji **Frontend** i kliknij trzy kropki w prawym górnym rogu.
- Wybierz **Custom repositories** (Niestandardowe repozytoria).
- Wklej adres URL repozytorium GitHub i wybierz kategorię **Lovelace**.
- Kliknij **ADD**.
- Karta „BMS Battery Cells Card” powinna być teraz dostępna w HACS. Kliknij **INSTALL**.
- Zasób zostanie automatycznie dodany do konfiguracji Lovelace.
</details>

<details>
  <summary> <b>Instalacja ręczna w HA</b></summary>  
 
### Instalacja ręczna w HA
1.  **Pobierz pliki:**
  - Pobierz plik `bms-battery-cells-card.js` z tego repozytorium.

2.  **Skopiuj pliki do Home Assistanta:**
  - Utwórz nowy folder o nazwie `bms-battery-cells-card` w katalogu `www/community` swojej konfiguracji Home Assistanta (katalog `www` znajduje się w tym samym miejscu co `configuration.yaml`).
  - Skopiuj wszystkie pobrane pliki do nowego folderu. Struktura katalogów powinna wyglądać tak:
      ```
      /config/www/community/bms-battery-cells-card/bms-battery-cells-card.js
      ```

3.  **Dodaj zasób w Home Assistantcie:**
  - W Home Assistantcie przejdź do **Ustawienia > Pulpity nawigacyjne**.
  - Kliknij menu trzech kropek w prawym górnym rogu i wybierz **Zasoby**.
  - Kliknij **+ Dodaj zasób**.
  - Jako adres URL wpisz `/local/community/bms-battery-cells-card/bms-battery-cells-card.js`.
  - Wybierz typ zasobu **Moduł JavaScript**.
  - Kliknij **Utwórz**.
</details>

---

## Konfiguracja

Po instalacji możesz dodać kartę do swojego pulpitu:

1.  **Włącz tryb edycji:**
  - Otwórz pulpit, do którego chcesz dodać kartę, i kliknij **Edytuj**.

2.  **Dodaj kartę:**
  - Kliknij **+ Dodaj kartę** i wyszukaj **„BMS Battery Cells Card”**.

3.  **Skonfiguruj opcje:**
  - Otworzy się okno konfiguracji, w którym możesz wygodnie dostosować wszystkie ustawienia.
  - **Encja BMS:** główna encja lub lista czujników.
  - **Zakres napięć:** określ minimalne i maksymalne napięcie do wyświetlania na wykresie/słupkach.
  - **Szczegóły:** wyświetlaj dodatkowe wartości, takie jak moc baterii, temperatura, delta czy średnie napięcie.

---

## Tryb YAML (opcjonalny)

Choć zalecana jest konfiguracja przez interfejs, kartę można skonfigurować również ręcznie w edytorze YAML:

### Opcje

| nazwa                                 | typ       | wymagane | opis                                                                                                         | wartość domyślna         |
| ------------------------------------- | --------- | -------- | ------------------------------------------------------------------------------------------------------------ | -------------------------- |
| `type`                                | `string`  | Tak      | Definicja typu karty. Musi mieć wartość `custom:bms-battery-cells-card`.                                    |                            |
| `title`                               | `string`  | Nie      | Tytuł wyświetlany u góry karty. Jeśli nie podano, używany jest tytuł domyślny w języku Home Assistanta.     | np. `"Battery Cells"`      |
| `cells`                               | `list`    | Tak      | Lista definicji ogniw (encja + nazwa).                                                                       | 4 przykładowe ogniwa       |
| `cells[].entity`                      | `string`  | Tak      | Encja czujnika reprezentująca napięcie ogniwa.                                                              |                            |
| `cells[].name`                        | `string`  | Nie      | Nazwa wyświetlana dla ogniwa.                                                                                | Indeks ogniwa              |
| `show_legend`                         | `boolean` | Nie      | Wyświetlaj skalę napięć (oś Y) po lewej stronie.                                                             | `true`                     |
| `container_padding`                   | `number`  | Nie      | Wewnętrzny odstęp (padding) kontenera karty (px).                                                            | `16`                       |
| `card_height`                         | `number`  | Nie      | Stała wysokość karty w pikselach.                                                                            | `380`                      |
| `cell_gap`                            | `number`  | Nie      | Odstęp między poszczególnymi ogniwami (px).                                                                  | `4`                        |
| `show_values`                         | `boolean` | Nie      | Wyświetlaj wartości napięć wewnątrz każdego ogniwa.                                                          | `true`                     |
| `show_values_on_top`                  | `boolean` | Nie      | Wyświetlaj wartości statystyk nad ikonami zamiast w jednej linii z nimi.                                       | `false`                    |
| `show_as_table`                       | `boolean` | Nie      | Widok tabeli: same liczby, bez słupków. Balansowane ogniwa otrzymują pomarańczową ramkę. | `false` |
| `show_battery_view`                   | `boolean` | Nie      | Widok baterii: rysuje akumulator w perspektywie ze wszystkimi ogniwami (zamiast słupków/tabeli). Używa tych samych progów, kolorów i przezroczystości co słupki. | `false` |
| `battery_shape`                       | `string`  | Nie      | Widok baterii: `standing` (stojąca szafa) lub `lying` (leżąca skrzynia). | `standing` |
| `battery_columns`                     | `number`  | Nie      | Widok baterii: liczba ogniw w rzędzie, `0` = automatycznie. | `0` |
| `battery_case_color`                  | `string`  | Nie      | Widok baterii: kolor obudowy (HEX). | `#3b4754` |
| `balance_type`                        | `string`  | Nie      | Widok baterii: `active` (ładunek płynie między ogniwami) lub `passive` (nadmiar zamienia się w ciepło). | `active` |
| `show_balance_icon`                   | `boolean` | Nie      | Ikona błyskawicy na balansowanych ogniwach (tabela i widok baterii). | `true` |
| `cells[].balance_entity`              | `string`  | Nie      | Czujnik balansera ogniwa (`on`, `true`, `1`, `balancing` lub `active` = balansowanie). | |
| `stat_balance_entity`                 | `string`  | Nie      | Balanser globalny. Bez czujników dla ogniw wyróżniane są ogniwa o najwyższym i najniższym napięciu. | |
| `enable_animations`                   | `boolean` | Nie      | Włączaj animacje ładowania i rozładowywania.                                                                 | `true`                     |
| `min_voltage`                         | `number`  | Nie      | Minimalne napięcie ogniwa do skalowania.                                                                     | `2.60`                     |
| `max_voltage`                         | `number`  | Nie      | Maksymalne napięcie ogniwa do skalowania.                                                                    | `3.65`                     |
| `show_min_max`                        | `boolean` | Nie      | Wyróżniaj ogniwa o najniższym i najwyższym napięciu.                                                         | `true`                     |
| `show_average`                        | `boolean` | Nie      | Wyświetlaj średnie napięcie ogniwa w statystykach.                                                           | `false`                    |
| `cell_background_color`               | `string`  | Nie      | Kolor tła ścieżki ogniwa. `gradient` lub dowolny kolor CSS.                                                  | `gradient`                 |
| `cell_background_opacity`             | `number`  | Nie      | Przezroczystość tła dla ścieżek ogniw (`0.0`–`1.0`).                                                         | `0.25`                     |
| `cell_bar_color`                      | `string`  | Nie      | Tryb koloru słupka: `range`, `delta` lub kolor HEX (własny).                                                  | `range`                    |
| `cell_bar_opacity`                    | `number`  | Nie      | Przezroczystość słupka ogniwa (`0.0`–`1.0`).                                                                 | `0.6`                      |
| `cell_bar_top_color`                  | `string`  | Nie      | Kolor górnej części słupka dla trybu `delta` (HEX).                                                          | `#173117`                  |
| `cell_bar_bottom_color`               | `string`  | Nie      | Kolor dolnej części słupka dla trybu `delta` (HEX).                                                          | `#3c2222`                  |
| `soc_entity`                          | `string`  | Nie      | Encja czujnika stanu naładowania (SoC).                                                                      |                            |
| `watt_entity`                         | `string`  | Nie      | Encja czujnika mocy (wartość dodatnia = ładowanie, ujemna = rozładowywanie).                                 |                            |
| `cell_diff_sensor`                    | `string`  | Nie      | Encja różnicy napięć (delty) ogniw (`mV` lub `V`, wykrywane na podstawie jednostki).                         |                            |
| `temp_entity`                         | `string`  | Nie      | Encja czujnika temperatury baterii (`°C`, `°F` lub `K` — zgodnie z jednostką raportowaną przez Home Assistant). |                            |
| `temp_mos_entity`                     | `string`  | Nie      | Czujnik temperatury MOSFET (widok szczegółowy, jednostka zgodnie z raportem z Home Assistant).                |                            |
| `cells[].resistance_entity`             | `string`  | Nie      | Czujnik rezystancji dla pojedynczego ogniwa, pokazywany na liście ogniw (widok szczegółowy).                 |                            |
| `show_title_in_detail`                | `boolean` | Nie      | Wyświetlaj `title` karty w widoku szczegółowym.                                                              | `true`                     |
| `show_status`                         | `boolean` | Nie      | Widok szczegółowy: ogólny status (Ładowanie / Rozładowywanie / Balansowanie / Bezczynność) na podstawie mocy/prądu i stanu balansowania. | `false` |
| `balance_led`                         | `boolean` | Nie      | Widok szczegółowy: pokazuj balansowanie ogniw jako diodę LED zamiast napisu „bal. on / bal. off”.            | `false`                    |
| `stat_heater_entity`                  | `string`  | Nie      | Widok szczegółowy: encja grzałki (`switch` / `input_boolean` / `select`), pokazywana obok Ładowania, Rozładowywania i Balansowania. |                            |
| `stat_heater_on` / `stat_heater_off` | `string`  | Nie      | Niestandardowe wartości WŁ./WYŁ. dla encji grzałki (np. dla encji typu `select`).                            |                            |

> **Jednostki:** temperatury są wyświetlane w jednostce encji (`°C`/`°F`/`K`). Napięcia ogniw oraz delta ogniw są normalizowane na podstawie atrybutu `unit_of_measurement` czujnika (`V`/`mV`); dla czujników bez jednostki stosowane jest automatyczne wykrywanie.

### Przykładowa konfiguracja

Prosty przykład:

```yaml
type: custom:bms-battery-cells-card
title: Battery Cells
cells:
  - entity: sensor.cell_1
    name: "1"
  - entity: sensor.cell_2
    name: "2"
  - entity: sensor.cell_3
```
Rozbudowany przykład:

```yaml
type: custom:bms-battery-cells-card
cells:
  - name: "1"
    entity: sensor.vrm_maximum_cell_voltage_batt_1
  - name: "2"
    entity: sensor.vrm_minimum_cell_voltage_batt_1
  - name: "3"
    entity: sensor.vrm_maximum_cell_voltage_batt_2
  - name: "4"
    entity: sensor.vrm_minimum_cell_voltage_batt_2
soc_entity: sensor.victron_system_battery_soc
watt_entity: sensor.vrm_battery_power_batt_1024
cell_background_color: "gradient"
cell_background_opacity: 0.28
cell_bar_color: "delta"
cell_bar_opacity: 0.75
cell_bar_top_color: "#13a826"
cell_bar_bottom_color: "#941414"
cell_diff_sensor: sensor.vrm_minimum_cell_voltage_batt_1
temp_entity: sensor.vrm_battery_temperature_batt_1
show_values_on_top: false
enable_animations: true
title: Battery Cells
thicker_borders: true
min_voltage: 2.6
max_voltage: 3.65
show_average: false
```

---

### Elementy CSS

Poniższe selektory pozwalają dostosować wygląd karty w Home Assistantcie (np. z użyciem `card_mod`).

| Selektor | Opis |
| :--- | :--- |
| `.header` | Górny obszar nagłówka karty. |
| `.card-header` | Kontener nagłówka grupujący tytuł oraz wartości statystyk. |
| `.title` | Tekst tytułu karty. |
| `.stats` | Kontener zbiorczy dla wskaźników i statystyk baterii. |
| `.stat-item` | Pojedynczy kafelek lub element statystyki. |
| `.stat-label` | Etykieta opisująca daną statystykę. |
| `.stat-value-row` | Wiersz łączący ikonę z wartością statystyki. |
| `.vertical-layout` | Układ pionowy ustawiający ikonę i wartość jedna pod drugą. |
| `.main-container` | Główny obszar roboczy zawierający wizualizację ogniw. |
| `.cells-container` | Kontener grupujący wszystkie słupki i elementy ogniw. |
| `.legend-col` | Kolumna skali napięć (oś Y) po boku widoku. |
| `.cell-wrapper` | Zewnętrzny kontener pojedynczego ogniwa (idealny np. pod ramki lub podświetlenia). |
| `.cell-item` | Główny element wizualny pojedynczego ogniwa. |
| `.min-cell` | Klasa nadawana ogniwu o najniższym napięciu. |
| `.max-cell` | Klasa nadawana ogniwu o najwyższym napięciu. |
| `.custom-tooltip` | Dymek informacyjny wyświetlany przy najechaniu kursorem lub dotknięciu. |
| `.cell-track-bg` | Tło ścieżki ogniwa (np. gradient lub jednolity kolor tła). |
| `.cell-bar` | Wypełnienie słupka odpowiadające aktualnemu napięciu ogniwa. |
| `.is-charging` | Stan aktywnej animacji ładowania. |
| `.is-discharging` | Stan aktywnej animacji rozładowywania. |
| `.charging-overlay` | Nakładka graficzna obsługująca efekt animacji przepływu. |
| `.cell-info-layer` | Warstwa zawierająca etykiety i odczyty nałożone na ogniwo. |
| `.cell-name-wrap` | Kontener otaczający nazwę ogniwa. |
| `.cell-name-badge` | Etykieta (badge) wyświetlająca nazwę lub numer ogniwa. |
| `.cell-val-wrap` | Kontener otaczający odczyt napięcia ogniwa. |
| `.cell-val-badge` | Etykieta prezentująca wartość napięcia ogniwa. |
| `.cell-voltage` | Element odpowiedzialny za formatowanie tekstu napięcia. |
| `ha-card` | Główny kontener karty Home Assistanta. |
| `ha-icon` | Ikony używane w nagłówku oraz sekcji statystyk. |

#### Przykłady stylów (`card_mod`)

**Stylizacja nagłówka i tytułu**

```yaml
type: custom:bms-battery-cells-card
title: Battery Cells
cells:
  - entity: sensor.cell_1
    name: "1"
  - entity: sensor.cell_2
    name: "2"
card_mod:
  style: |
    .title {
      font-size: 1.55rem;
      font-weight: 700;
      color: #00e676;
    }
    .header.card-header {
      padding-bottom: 8px;
      border-bottom: 1px solid rgba(0, 230, 118, 0.28);
    }
```

Wyraźne wyróżnienie ogniw Min i Max

```yaml
type: custom:bms-battery-cells-card
title: Battery Cells
cells:
  - entity: sensor.cell_1
    name: "1"
  - entity: sensor.cell_2
    name: "2"
card_mod:
  style: |
    .cell-wrapper.min-cell {
      border: 2px solid #29b6f6;
      border-radius: 8px;
      box-shadow: inset 0 0 10px rgba(41, 182, 246, 0.45);
    }
    .cell-wrapper.max-cell {
      border: 2px solid #ef5350;
      border-radius: 8px;
      box-shadow: inset 0 0 10px rgba(239, 83, 80, 0.45);
    }
```

Stonowane etykiety nazw ogniw

```yaml
type: custom:bms-battery-cells-card
title: Battery Cells
cells:
  - entity: sensor.cell_1
    name: "1"
  - entity: sensor.cell_2
    name: "2"
card_mod:
  style: |
    .cell-name-badge {
      background: rgba(255, 255, 255, 0.08);
      color: #e0e0e0;
      font-weight: 500;
      letter-spacing: 0.4px;
    }
```

Wygląd dymka podpowiedzi

```yaml
type: custom:bms-battery-cells-card
title: Battery Cells
cells:
  - entity: sensor.cell_1
    name: "1"
  - entity: sensor.cell_2
    name: "2"
card_mod:
  style: |
    .cell-name-badge {
      background: rgba(255,255,255,0.08);
      color: #e0e0e0;
      font-weight: 500;
      letter-spacing: 0.4px;
    }
```

ha-icon,Ikony używane w sekcji statystyk.
