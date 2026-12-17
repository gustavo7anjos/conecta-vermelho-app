"""Importa um JSON CNES previamente baixado e extraído do portal oficial.
Uso: python scripts/import-cnes.py arquivo.json
Valide os campos da versão baixada antes de publicar.
"""
import json
import sys
from pathlib import Path
from collections import defaultdict
from datetime import datetime, timezone

SOURCE = "https://dadosabertos.saude.gov.br/dataset/cnes-cadastro-nacional-de-estabelecimentos-de-saude"
def main():
    data = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8-sig"))
    if isinstance(data, dict):
        data = data.get("estabelecimentos")
    if not isinstance(data, list) or not data:
        raise ValueError("Estrutura CNES desconhecida ou vazia")
    groups = defaultdict(dict)
    skipped = 0
    for row in data:
        if not isinstance(row, dict):
            skipped += 1
            continue
        if str(row.get("CO_MOTIVO_DESAB") or "").strip():
            continue
        city = str(row.get("CO_IBGE", "")).strip()
        code = str(row.get("CO_CNES", "")).strip()
        name = str(row.get("NO_FANTASIA") or "").strip()
        if len(city) not in (6, 7) or not city.isdigit() or not code.isdigit() or not name:
            skipped += 1
            continue
        if str(row.get("CO_AMBULATORIAL_SUS", "")).upper() not in ("S", "SIM", "1", "TRUE"):
            continue
        address = ", ".join(str(row.get(k) or "").strip() for k in ("NO_LOGRADOURO", "NU_ENDERECO", "NO_BAIRRO") if row.get(k))
        try:
            lat = float(row.get("NU_LATITUDE"))
            lon = float(row.get("NU_LONGITUDE"))
            coords = [lat, lon] if -34 <= lat <= 6 and -74 <= lon <= -28 else None
        except (ValueError, TypeError):
            coords = None
        groups[city[:6]][code.zfill(7)] = {"cnes": code.zfill(7), "name": name, "address": address, "coordinates": coords}
    if not groups:
        raise ValueError("Nenhum registro elegível. Confira o esquema e o indicador SUS antes de continuar.")
    out = Path("public/cnes")
    out.mkdir(parents=True, exist_ok=True)
    stamp = datetime.now(timezone.utc).isoformat()
    for city, rows in groups.items():
        (out / (city + ".json")).write_text(json.dumps({"source": SOURCE, "importedAt": stamp, "units": list(rows.values())}, ensure_ascii=False), encoding="utf-8")
    print(f"{len(groups)} municípios; {sum(map(len, groups.values()))} registros; {skipped} registros inválidos. Revise antes de publicar.")

if __name__ == "__main__":
    main()
