"""Helper for the MIC bulk-confirm script. Run with: python -I sheet.py ...

  sheet.py dump   <xlsx> <out.json>             rows -> JSON [{row, txn, status}]
  sheet.py update <xlsx> <log.json> <backup>    set Mail Status = Yes for every
                                                row listed in the send log
                                                (a backup copy is saved first)
"""
import json
import shutil
import sys

import openpyxl

STATUS_COL_NAME = "Mail Status"
TXN_COL_NAME = "Transaction ID"


def columns(ws):
    header = [str(c.value).strip() if c.value else "" for c in ws[1]]
    return header.index(TXN_COL_NAME) + 1, header.index(STATUS_COL_NAME) + 1


def dump(xlsx, out):
    ws = openpyxl.load_workbook(xlsx).worksheets[0]
    txn_col, status_col = columns(ws)
    rows = []
    for r in range(2, ws.max_row + 1):
        txn = ws.cell(r, txn_col).value
        status = ws.cell(r, status_col).value
        rows.append({
            "row": r,
            "txn": str(txn).strip().upper() if txn else "",
            "status": str(status).strip() if status else "",
        })
    json.dump(rows, open(out, "w"))
    print(f"dumped {len(rows)} rows")


def update(xlsx, log_path, backup):
    log = json.load(open(log_path))
    wanted = sorted({row for entry in log for row in entry["rows"]})
    shutil.copy2(xlsx, backup)  # backup first
    wb = openpyxl.load_workbook(xlsx)
    ws = wb.worksheets[0]
    txn_col, status_col = columns(ws)
    changed = 0
    for r in wanted:
        cell = ws.cell(r, status_col)
        if str(cell.value).strip().lower() != "yes":
            cell.value = "Yes"
            changed += 1
    try:
        wb.save(xlsx)
    except PermissionError:
        print("CANNOT SAVE: close the Excel file and run this again.")
        sys.exit(2)
    print(f"backup saved to {backup}; set {changed} rows to Yes ({len(wanted)} rows in log)")


if __name__ == "__main__":
    cmd = sys.argv[1]
    if cmd == "dump":
        dump(sys.argv[2], sys.argv[3])
    elif cmd == "update":
        update(sys.argv[2], sys.argv[3], sys.argv[4])
    else:
        sys.exit("unknown command")
