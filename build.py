import csv, json
rows = list(csv.reader(open('src/companies.csv', encoding='utf-8-sig')))[1:]
data = json.dumps(rows, separators=(',', ':')).replace('<', '\\u003c')
page = open('src/template.html', encoding='utf-8').read().replace('/*DATA*/', data)
open('index.html', 'w', encoding='utf-8').write(page)
