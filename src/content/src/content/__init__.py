import pandas as pd
from unidecode import unidecode
import re

def escape_refs(s: str) -> str:
	for match in re.findall(r"!GND:[0-9]+", s):
		s.replace(match, f"[NAME](/resolve/gnd/{match.replace("!GND", "")})")
	return s


def main() -> None:
    table = pd.read_excel("Gelehrtenliste_2026.xlsx")
    with open("../pages/gelehrte/index.md", "w") as f:
        f.write("""---
layout: "../../layouts/Gelehrtenliste.astro"
---\n# Gelehrte\n""")
        for name in table["Name (bekannte Form)"]:
            name_arab = table[table["Name (bekannte Form)"] == name][
                "Name (arabisch, langform, Umschrift)"
            ].values[0]  # pyright: ignore[reportAttributeAccessIssue]
            name_lat = str(table[table["Name (bekannte Form)"] == name][
                "Name (latinisiert)"
            ].values[0]).replace("nan", "") # pyright: ignore[reportAttributeAccessIssue]

            geburtsdatum = str(table[table["Name (bekannte Form)"] == name][
                "Geburtsdatum"
            ].values[0]).replace("nan", "unbekannt")  # pyright: ignore[reportAttributeAccessIssue]
            sterbedatum = str(table[table["Name (bekannte Form)"] == name][
                "Sterbedatum"
            ].values[0]).replace("nan", "unbekannt")  # pyright: ignore[reportAttributeAccessIssue]
            geburtsort = str(table[table["Name (bekannte Form)"] == name][
                "Geburtsort"
            ].values[0]).replace("nan", "unbekannt")  # pyright: ignore[reportAttributeAccessIssue]
            sterbeort = str(table[table["Name (bekannte Form)"] == name][
                "Sterbeort"
            ].values[0]).replace("nan", "unbekannt")  # pyright: ignore[reportAttributeAccessIssue]
            gnd_wd_id = str(table[table["Name (bekannte Form)"] == name][
                "ID"
            ].values[0]).replace("nan", "unbekannt") # pyright: ignore[reportAttributeAccessIssue]

            metalle_errungenschaften = str(table[table["Name (bekannte Form)"] == name][
                "M1 Metalle"
            ].values[0]).replace("nan", "").replace(";", "\n\n - ") # pyright: ignore[reportAttributeAccessIssue]

            glas_keramik_errungenschaften = str(table[table["Name (bekannte Form)"] == name][
                "M2 Glas / Keramik"
            ].values[0]).replace("nan", "").replace(";", "\n\n - ") # pyright: ignore[reportAttributeAccessIssue]

            nautik_errungenschaften = str(table[table["Name (bekannte Form)"] == name][
                "M3 Nautik"
            ].values[0]).replace("nan", "").replace(";", "\n\n - ") # pyright: ignore[reportAttributeAccessIssue]

            mathe1_errungenschaften = str(table[table["Name (bekannte Form)"] == name][
                "M4-1 Dreiecke und Zahlen"
            ].values[0]).replace("nan", "").replace(";", "\n\n - ") # pyright: ignore[reportAttributeAccessIssue]

            mathe2_errungenschaften = str(table[table["Name (bekannte Form)"] == name][
                "M4-2 Größen und Gewichte"
            ].values[0]).replace("nan", "").replace(";", "\n\n - ") # pyright: ignore[reportAttributeAccessIssue]


            einfluss = str(table[table["Name (bekannte Form)"] == name][
                "Einfluss"
            ].values[0]).replace("nan", "").replace(";", "\n\n - ") # pyright: ignore[reportAttributeAccessIssue]

            zeitgleich_mit = str(table[table["Name (bekannte Form)"] == name][
                "Weggefährten / zeitgleich mit"
            ].values[0]).replace("nan", "").replace(";", "\n\n\t- ") # pyright: ignore[reportAttributeAccessIssue]


            id = unidecode(name).strip().replace(" ", "_").lower()

            if name_lat != "":
                f.write(f"[{name} ({str(name_lat).replace(";", ",")})](/gelehrte/{id})\n\n")
            else:
                f.write(f"[{name}](/gelehrte/{id})\n\n")

            with open(f"../pages/gelehrte/{id}.md", "w") as f2:
                f2.write("""---
layout: "../../layouts/GelehrterLayout.astro"
---\n""")
                f2.write(f"# {name_arab}: {name}\n")
                f2.write(f"**Name (latinisiert)**: {name_lat}\n\n")
                f2.write(f"**Geboren:** {geburtsdatum} in {geburtsort}. ")
                f2.write(f"**Gestorben:** {sterbedatum} in {sterbeort}\n\n")
                f2.write(f"**Errungenschaften zur Metallverarbeitung:**\n\n{metalle_errungenschaften}\n\n")
                f2.write(f"**Errungenschaften zur Keramik- und Glasverarbeitung:**\n\n{glas_keramik_errungenschaften}\n\n")
                f2.write(f"**Einfluss:** {escape_refs(einfluss)}")

            with open(f"../pages/resolve/gnd/{gnd_wd_id}.astro", "w") as f3:
            	f3.write(f"""---
return Astro.redirect("/gelehrte/{id}", 301);
---""")
