#!/usr/bin/env python3
"""Fetches the public datasets Geography Lab bundles, and writes compact JSON into ui/. Run from geography-lab/. Records date and sources.
Sources: Natural Earth (public domain), NASA POWER climatology (MERRA-2), World Bank indicators (CC BY 4.0), USGS earthquake catalogue (public domain)."""
import json, sys, time, datetime, urllib.request, urllib.parse
TODAY = datetime.date.today().isoformat()
def get(url, tries=4):
    for i in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'geography-lab-data-build'}), timeout=60) as r: return json.load(r)
        except Exception as e:
            if i == tries - 1: raise
            time.sleep(2 + 3 * i)
def rnd(c, n=1):
    return [round(c[0], n), round(c[1], n)]
def world():
    g = get('https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_admin_0_countries.geojson')
    out = []
    for f in g['features']:
        p = f['properties']; geo = f['geometry']
        polys = geo['coordinates'] if geo['type'] == 'MultiPolygon' else [geo['coordinates']]
        rings = [[rnd(c) for c in poly[0]] for poly in polys]
        out.append({'name': p['NAME'], 'iso': p['ADM0_A3'] if p['ISO_A3'] in ('-99', None) else p['ISO_A3'], 'continent': p['CONTINENT'], 'rings': rings})
    json.dump({'source': 'Natural Earth 110m admin-0 countries (public domain)', 'fetched': TODAY, 'countries': out}, open('ui/world.json', 'w'), separators=(',', ':'))
    print('world', len(out))
STATION_CREDIT = ' For Mbabane and Manzini we use real weather stations (WMO). The years are 1961-1990.'
def stations(places):
    # weather station figures replace the grid where we have them, so a new fetch cannot undo this
    S = json.load(open('data/stations.json'))['places']
    for p in places:
        s = S.get(p['name'])
        if s: p.update(temp=[round((a + b) / 2 + 1e-9, 1) for a, b in zip(s['max'], s['min'])], rain=[round(r) for r in s['rain']], src=s['src'])
def overlay():
    d = json.load(open('ui/climate.json'))
    stations(d['places'])
    if STATION_CREDIT not in d['source']: d['source'] += '.' + STATION_CREDIT
    json.dump(d, open('ui/climate.json', 'w'), separators=(',', ':'))
def climate():
    places = json.load(open('data/places.json'))
    out = []
    days = [31, 28.25, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
    M = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']
    for p in places:
        q = urllib.parse.urlencode({'parameters': 'T2M,PRECTOTCORR', 'community': 'AG', 'longitude': p['lon'], 'latitude': p['lat'], 'format': 'JSON'})
        d = get('https://power.larc.nasa.gov/api/temporal/climatology/point?' + q)['properties']['parameter']
        out.append(dict(p, temp=[round(d['T2M'][m], 1) for m in M], rain=[round(d['PRECTOTCORR'][m] * days[i]) for i, m in enumerate(M)]))
        time.sleep(0.4)
    stations(out)
    json.dump({'source': 'from a computer model of the weather, not a weather station. Each value covers about 50 km (MERRA-2). NASA POWER monthly averages.' + STATION_CREDIT, 'period': '2001-2025', 'fetched': TODAY, 'places': out}, open('ui/climate.json', 'w'), separators=(',', ':'))
    print('climate', len(out))
IND = {'pop': 'SP.POP.TOTL', 'u15': 'SP.POP.0014.TO.ZS', 'w': 'SP.POP.1564.TO.ZS', 'o65': 'SP.POP.65UP.TO.ZS', 'cbr': 'SP.DYN.CBRT.IN', 'cdr': 'SP.DYN.CDRT.IN', 'tfr': 'SP.DYN.TFRT.IN', 'life': 'SP.DYN.LE00.IN', 'gdp': 'NY.GDP.PCAP.CD', 'urban': 'SP.URB.TOTL.IN.ZS'}
LATEST = {'energy': 'EG.USE.PCAP.KG.OE', 'elec': 'EG.ELC.ACCS.ZS', 'renew': 'EG.FEC.RNEW.ZS', 'co2': 'EN.ATM.CO2E.PC', 'agland': 'AG.LND.AGRI.ZS', 'undernourished': 'SN.ITK.DEFC.ZS', 'agrgdp': 'NV.AGR.TOTL.ZS', 'agremp': 'SL.AGR.EMPL.ZS', 'netmig': 'SM.POP.NETM', 'refugees': 'SM.POP.REFG', 'internet': 'IT.NET.USER.ZS'}  # newest non-empty value 2005-2023, stored as [value, year]
YEARS = [1960, 1970, 1980, 1990, 2000, 2010, 2020, 2023]
def worldbank():
    ctry = {}
    meta = get('https://api.worldbank.org/v2/country?format=json&per_page=400')[1]
    for c in meta:
        if c['region']['id'] == 'NA' or c['incomeLevel']['id'] == 'NA' or not c['capitalCity']: continue  # drop aggregates
        ctry[c['id']] = {'capital': c['capitalCity'], 'name': c['name'], 'region': c['region']['value'], 'income': c['incomeLevel']['value'], 'data': {}}
    for key, code in IND.items():
        rows = get('https://api.worldbank.org/v2/country/all/indicator/%s?format=json&per_page=20000&date=1960:2023' % code)[1]
        for r in rows:
            c = ctry.get(r['countryiso3code'])
            if c and r['value'] is not None and int(r['date']) in YEARS: c['data'].setdefault(r['date'], {})[key] = round(r['value'], 2)
        print(key, end=' ', flush=True)
    for key, code in LATEST.items():
        try: rows = get('https://api.worldbank.org/v2/country/all/indicator/%s?format=json&per_page=20000&date=2005:2023' % code)[1]
        except Exception as e: print('\nSKIPPED', key, code, e); continue
        for r in rows:
            c = ctry.get(r['countryiso3code'])
            if c and r['value'] is not None:
                cur = c.setdefault('latest', {}).get(key)
                if not cur or int(r['date']) > cur[1]: c['latest'][key] = [round(r['value'], 2), int(r['date'])]
        print(key, end=' ', flush=True)
    ctry = {k: v for k, v in ctry.items() if v['data'].get('2023') or v['data'].get('2020')}
    json.dump({'source': 'World Bank World Development Indicators (CC BY 4.0)', 'fetched': TODAY, 'indicators': IND, 'latest_indicators': LATEST, 'years': YEARS, 'countries': ctry}, open('ui/worldbank.json', 'w'), separators=(',', ':'))
    print('\nworldbank', len(ctry))
def quakes():
    out = []
    for y0, y1 in [(2000, 2007), (2008, 2015), (2016, 2025)]:
        q = urllib.parse.urlencode({'format': 'geojson', 'minmagnitude': 6.0, 'starttime': f'{y0}-01-01', 'endtime': f'{y1}-12-31', 'orderby': 'time', 'limit': 5000})
        for f in get('https://earthquake.usgs.gov/fdsnws/event/1/query?' + q)['features']:
            lon, lat, depth = f['geometry']['coordinates']; out.append([round(lon, 1), round(lat, 1), round(depth), round(f['properties']['mag'], 1), int(f['properties']['time'] // 31556952000) + 1970])
    json.dump({'source': 'USGS earthquake catalogue, magnitude 6.0 and above, 2000-2025 (public domain)', 'fetched': TODAY, 'fields': ['lon', 'lat', 'depth_km', 'mag', 'year'], 'events': out}, open('ui/quakes.json', 'w'), separators=(',', ':'))
    print('quakes', len(out))
if __name__ == '__main__':
    for step in (sys.argv[1:] or ['world', 'climate', 'worldbank', 'quakes']): globals()[step]()
