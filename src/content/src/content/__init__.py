import pandas as pd
from unidecode import unidecode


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
            name_lat = table[table["Name (bekannte Form)"] == name][
                "Name (latinisiert)"
            ].values[0]  # pyright: ignore[reportAttributeAccessIssue]
            geburtsdatum = table[table["Name (bekannte Form)"] == name][
                "Geburtsdatum"
            ].values[0]  # pyright: ignore[reportAttributeAccessIssue]
            sterbedatum = table[table["Name (bekannte Form)"] == name][
                "Sterbedatum"
            ].values[0]  # pyright: ignore[reportAttributeAccessIssue]
            geburtsort = table[table["Name (bekannte Form)"] == name][
                "Geburtsort"
            ].values[0]  # pyright: ignore[reportAttributeAccessIssue]
            sterbeort = table[table["Name (bekannte Form)"] == name][
                "Sterbeort"
            ].values[0]  # pyright: ignore[reportAttributeAccessIssue]
            gnd_wd_id = table[table["Name (bekannte Form)"] == name][
                "ID"
            ].values[0] # pyright: ignore[reportAttributeAccessIssue]

            id = unidecode(name).strip().replace(" ", "_").lower()
            f.write(f"[{name} ({str(name_lat).replace(";", ",")})](/gelehrte/{id})\n\n")
            with open(f"../pages/gelehrte/{id}.md", "w") as f2:
                f2.write("""---
layout: "../../layouts/GelehrterLayout.astro"
---\n""")
                f2.write(f"# {name_arab}: {name}\n")
                f2.write(f"**Name (latinisiert)**: {name_lat}\n\n")
                f2.write(f"**Geboren:** {geburtsdatum} in {geburtsort}. ")
                f2.write(f"**Gestorben:** {sterbedatum} in {sterbeort}\n\n")
            with open(f"../pages/resolve/gnd/{gnd_wd_id}.astro", "w") as f3:
            	f3.write(f"""---
return Astro.redirect("/gelehrte/{id}", 301);
---""")
