"""Portfolio packaging helper: rebuild SQLite locally and rerun the reconstructed SQL.
Requires Python 3.8+ and SQLite 3.25+. No external Python packages.
"""
import argparse, csv, sqlite3
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
COLS = ['Date received','Product','Sub-product','Issue','Company','Submitted via',
        'Company response to consumer','Timely response?','Complaint ID']
def import_raw(db, source):
    with source.open(encoding='utf-8-sig',newline='') as f:
        reader = csv.DictReader(f)
        missing = set(COLS) - set(reader.fieldnames or [])
        if missing:
            raise ValueError(f'Missing columns: {sorted(missing)}')
        db.execute('DROP TABLE IF EXISTS complaints_raw')
        db.execute('CREATE TABLE complaints_raw (' + ','.join(f'[{x}] TEXT' for x in COLS) + ')')
        db.executemany('INSERT INTO complaints_raw VALUES ('+','.join('?' for _ in COLS)+')',
                       ([row[x] for x in COLS] for row in reader))

def check_csv(path, header, rows):
    with path.open(encoding='utf-8-sig',newline='') as f:
        original = list(csv.reader(f))
    assert original[0] == list(header), f'{path.name}: columns differ'
    assert len(original)-1 == len(rows), f'{path.name}: number of rows differs'
    for i,(old,new) in enumerate(zip(original[1:],rows),start=2):
        for a,b in zip(old,new):
            if b is None:
                assert a == '', (path.name,i,a,b)
            elif isinstance(b,(int,float)):
                assert abs(float(a)-b)<1e-8, (path.name,i,a,b)
            else:
                assert a == b, (path.name,i,a,b)

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('raw_csv',type=Path)
    p.add_argument('--out',type=Path,default=ROOT/'build')
    p.add_argument('--check-snapshot',action='store_true',help='Compare all outputs with the saved original CSVs.')
    args=p.parse_args()
    args.out.mkdir(parents=True,exist_ok=True)
    db=sqlite3.connect(args.out/'complaints.db')
    try:
        import_raw(db,args.raw_csv)
        print('Profile:',db.execute((ROOT/'sql/01_profile.sql').read_text()).fetchone())
        db.executescript((ROOT/'sql/02_clean.sql').read_text())
        print('Clean records:',db.execute('SELECT COUNT(*) FROM complaints_clean').fetchone()[0])
        for query in sorted((ROOT/'sql').glob('q*.sql')):
            cursor=db.execute(query.read_text())
            header=[x[0] for x in cursor.description]; rows=cursor.fetchall()
            out=args.out/(query.stem+'.csv')
            with out.open('w',encoding='utf-8',newline='') as f:
                writer=csv.writer(f);writer.writerow(header);writer.writerows(rows)
            if args.check_snapshot:
                check_csv(ROOT/'data/processed'/out.name,header,rows)
            print(f'{out.name}: {len(rows)} rows'+ (' | matches snapshot' if args.check_snapshot else ''))
        db.commit()
    finally:
        db.close()
if __name__=='__main__':main()
