import json,re,collections,sys
import os
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','docs','')
# lab: [(part, regex)] ; a point goes to the lab with most keyword hits among the labs TOPICS.txt allows for its grade
P={
'materials':[('property',r'propert|strength|strong|brittle|flexib|waterproof|magnetic|densit'),('use',r'material|purpose|raw|manufactur|processed|use[sd]? (of|for)|indigenous|textile|plastic|wood|ceramic|fibre')],
'states':[('particle',r'particle|kinetic (molecular )?theory|arrangement|matter'),('change',r'melt|boil|freez|evaporat|condens|sublim|change[s]? of state|heating curve|cooling curve|melting point|boiling point'),('gas',r'pressure|brownian|volume of a gas|solid, liquid')],
'diffusion':[('spread',r'diffusion|diffuse'),('mass',r'molecular mass|rate of diffusion')],
'classify':[('kind',r'element|compound|molecule|pure substance'),('mixture',r'mixture|homogeneous|heterogeneous'),('name',r'classif|symbol|metalloid')],
'separate':[('method',r'filtr|filter|evapor|distil|separat|decant|sieve|magnet|funnel|crystallis|solvent'),('use',r'recycl|sorting waste|separating')],
'purity':[('chroma',r'chromatogra|r ?f value|locating'),('pure',r'purity|melting point|boiling point|pure and impure')],
'solutions':[('dissolve',r'dissol|solubil|solute|solvent|solution|saturat'),('conc',r'concentration|mol.{0,6}dm|standard solution'),('ions',r'aqueous|dissociat|hydration|conductivity|precipitat|ion exchange')],
'water':[('clean',r'water (purif|treat|supply)|purif|clean water|drinking|chlorin|sewage|germ|filter'),('hard',r'hard|soft water|soap'),('cycle',r'hydrosphere|water resource|water cycle|pollut|river|dam')],
'atom':[('part',r'proton|neutron|electron|nucle|atomic (number|mass)|sub-?atomic|atom'),('isotope',r'isotope|relative atomic mass|abundance'),('history',r'model of the atom|rutherford|thomson|bohr|dalton|history|discover')],
'electrons':[('shell',r'shell|electron (arrangement|configuration|diagram)|noble gas structure|valence'),('orbital',r'orbital|aufbau|hund|pauli|[spd]-'),('energy',r'ionisation energy|energy level')],
'periodic':[('place',r'periodic table|group|period\b'),('trend',r'trend|periodicity|ionisation energ|electronegativ|atomic radi|densit')],
'groups':[('one',r'group (i\b|1\b)|alkali|lithium|sodium|potassium'),('seven',r'halogen|group (vii|7)|chlorine|bromine|iodine'),('other',r'noble|transition|group (viii|0)')],
'ionic':[('ion',r'\bions?\b|cation|anion|electron (loss|gain|transfer)|ionic bond'),('lattice',r'lattice|ionic (compound|substance|solid|structure)|conduct|molten')],
'covalent':[('pair',r'covalent|shar|lewis|dot|lone pair|bonding pair|dative|coordinate|chemical bond'),('molecule',r'molecul|diatomic|bond (energy|length)')],
'metallic':[('bond',r'metallic bond|delocali|sea of electrons|positive ions'),('alloy',r'alloy|steel|malleab')],
'structures':[('giant',r'diamond|graphite|silic|giant|macromolec|covalent network|structure'),('simple',r'simple molecul|iodine|ice\b|molecular (solid|structure)')],
'shapes':[('shape',r'shape|vsepr|linear|tetrahedral|trigonal|angular'),('polar',r'polar|electronegativ|dipole')],
'imf':[('type',r'intermolecular|van der waals|london|hydrogen bond|dipole|interatomic|ion-dipole|induced'),('effect',r'boiling|melting|vapour pressure|viscosity|expansion|physical propert|density of ice|conductivity')],
'idealgas':[('law',r'boyle|charles|pressure.{0,20}(volume|temperature)|ideal gas|pv|gas law|kelvin'),('real',r'real gas|deviat|kinetic theory')],
'formulas':[('write',r'formula|valenc|oxidation number'),('name',r'\bname|nomenclature|-ide|-ate|polyatomic')],
'balance':[('equation',r'equation|balanc'),('mass',r'conserv|constant (composition|proportion)|word equation|reactants and products|law of')],
'mole':[('mass',r'mole\b|mol\b|molar mass|relative (molecular|formula)|avogadro|number of particles'),('gas',r'molar (gas )?volume|22\.4|24 ?dm|volume of gas'),('conc',r'concentration|percentage composition')],
'limiting':[('limit',r'limiting|excess|reacting mass|stoichiometric'),('yield',r'yield|percentage purity|percentage (composition|by mass)'),('empirical',r'empirical|molecular formula|water of crystal')],
'reactions':[('change',r'physical (and|or) chemical|physical change|chemical change|separat.{0,20}particles|new substance|synthesis|decomposition'),('sign',r'reactant|product|sign|conservation|rearrang|reaction')],
'energychange':[('heat',r'exotherm|endotherm|enthalpy|heat|energy (level|profile|diagram)|delta|∆h'),('bond',r'bond (energ|break|mak)|activat|catalyst')],
'rate':[('factor',r'factor|catalyst|concentration|temperature|surface|collision|activation|maxwell'),('measure',r'measure|graph|rate of|speed|average|method')],
'equilibrium':[('shift',r'le chatelier|factor|shift|pressure|temperature|concentration|catalyst|haber|contact'),('idea',r'reversibl|dynamic|closed system|open system|equilibrium')],
'kc':[('expr',r'k ?c\b|equilibrium constant|expression'),('calc',r'calculat|ice table|table|amount')],
'redox':[('define',r'oxidation|reduction|oxidising|reducing'),('number',r'oxidation (number|state)'),('half',r'half.?reaction|balance|electron transfer|spectator')],
'acids':[('indicator',r'indicator|litmus|identify.{0,20}acid|household|neutral substance|properties of acid'),('react',r'react|metal|oxide|carbonate|neutralis|salt'),('theory',r'arrhenius|br[øo]nsted|lowry|proton|conjugate|ampholyte|strong|weak|concentrated|dilute|ionis|define acid|amphiprotic')],
'ph':[('scale',r'\bph\b|scale|h\+|hydronium|hydroxide ion'),('water',r'kw|auto|ionisation of water|hydrolysis|salt solution')],
'titration':[('method',r'titrat|burette|pipette|indicator|end.?point|equivalence'),('calc',r'calculat|concentration|standard solution')],
'oxides':[('type',r'acidic|basic|amphoteric|neutral oxide|types of oxide'),('burn',r'burn|oxygen|non-metal|metal oxide|carbon monoxide|sulfur dioxide')],
'salts':[('make',r'preparation|prepar|salt|crystal|precipitat|method'),('soluble',r'solubil|insoluble|soluble')],
'iontests':[('ion',r'test.{0,30}ion|cation|anion|precipitat|sodium hydroxide|ammonia|silver nitrate|barium|flame|identif'),('gas',r'gas|limewater|splint|litmus')],
'carbonates':[('heat',r'limestone|calcium carbonate|lime|thermal decomposition|carbonate'),('use',r'use|soil|acidity|cement')],
'metalsort':[('property',r'propert|physical|shin|conduct|malleab|ductil|metal'),('use',r'use|aluminium|copper|zinc|iron|steel|lead')],
'reactivity':[('series',r'reactivity|order|more reactive|displace'),('react',r'react|water|steam|dilute acid|oxide')],
'corrosion':[('rust',r'rust|corrosion|corrode'),('protect',r'prevent|protect|paint|galvanis|sacrificial|barrier|burn|metal oxide|oxygen')],
'extraction':[('ore',r'ore\b|mineral|mining|mine|deposit|earth|gold|platinum|crust|lithosphere'),('furnace',r'extract|blast furnace|reduc|electrolysis|iron|aluminium'),('impact',r'impact|environment|recycl|economy|jobs|health')],
'electrolysis':[('split',r'electrolysis|electrolyt|anode|cathode|discharg|molten|brine'),('use',r'plating|electroplat|refin|chlor-?alkali|industr|uses?\b')],
'galvanic':[('cell',r'galvanic|voltaic|half.?cell|salt bridge|battery|cell notation|cell reaction'),('emf',r'emf|potential|standard hydrogen|e ?θ|spontane')],
'fuelcell':[('fuel',r'fuel cell|hydrogen'),('solar',r'photovoltaic|solar|semiconductor|alternat')],
'organicnames':[('name',r'iupac|name|naming|structural|formula|isomer'),('group',r'functional group|homologous|saturated|organic molecule|alkane|alkene|alkyne|aldehyde|ketone|ester|haloalkane|carbox|alcohol')],
'organicprops':[('boil',r'boiling|melting|vapour pressure|physical propert|viscosity'),('force',r'chain|branch|van der waals|intermolecular|hydrogen bond')],
'organicreact':[('type',r'addition|substitution|elimination|hydrogenation|halogenation|hydration|cracking|combustion|reaction'),('test',r'bromine water|saturat|distinguish|alkene|alkane')],
'alcohols':[('make',r'alcohol|ethanol|ferment|methanol'),('acid',r'carboxylic|ethanoic|ester|acid')],
'polymers':[('join',r'polymer|monomer|addition|condensation|repeat|nylon|polyester|protein'),('waste',r'plastic|recycl|dispos|biodegrad|environment')],
'fuels':[('oil',r'petroleum|crude|fraction|refiner|natural gas|coal'),('burn',r'fuel|combust|biodiesel|biofuel|carbon monoxide|energy')],
'air':[('parts',r'composition|air|oxygen|nitrogen|noble|carbon dioxide'),('harm',r'pollut|acid rain|greenhouse|climate|global warming|ozone|catalytic|sulfur|atmosphere')],
'fertiliser':[('npk',r'fertili|npk|nitrogen|phosphor|potassium|nutrient|eutroph'),('plant',r'haber|ostwald|contact|ammonia|nitric|sulfuric|industr|manufactur')],
}
topics=[l.strip().split('|') for l in open(R+'TOPICS.txt') if l.strip() and l[0]!='#']
allow=collections.defaultdict(list)
for s,g,t in topics:
    name,labs=t.split(' >'); s={'eg':'egcse','ig':'igcse'}.get(s,s)
    allow[(s,g)].append((name,[x for x in labs.split() if not x.startswith('@')]))
raw=json.load(open('raw.json'))
out=collections.OrderedDict();miss=[]
for s,g,rt,text in raw:
    key=(s,g)
    rows=allow[key] if s!='igcse' else allow[('igcse',rt.split()[0])]
    cand=[l for _,ls in rows for l in ls]
    tl=text.lower(); ctx=rt.lower()
    def score(l,t): return sum(len(re.findall(r,t)) for _,r in P[l])
    best=max(cand,key=lambda l:(3*score(l,tl)+score(l,ctx), -cand.index(l)))
    if 3*score(best,tl)+score(best,ctx)==0: miss.append((s,g,rt,text))
    part=max(P[best],key=lambda p:len(re.findall(p[1],tl)))[0]
    W=lambda t:set(w.rstrip('s') for w in re.findall(r'[a-z]{4,}',t.lower()))-{'material','and','with'}
    name=max([(n,ls) for n,ls in rows if best in ls],key=lambda r:(3*len(W(r[0])&W(rt))+len(W(r[0])&W(text)), -rows.index(r)))[0]
    gg='ig' if s=='igcse' else '45' if s=='egcse' else g
    if s=='egcse': name=g+' '+name
    out.setdefault((s,gg,name),[]).append(f"{text} >{best}.{part}")
hdr='''# Official learning points, word for word. syllabus|grade|official topic|point >skill;point >skill   (the skill is lab.part, see BUILD_PLAN.md)
# caps 4-6 = Natural Sciences and Technology, caps 7-9 = Natural Sciences (both Matter and Materials), caps 10-12 = Physical Sciences (chemistry); tech = Technical Sciences; egcse = 6888 chemistry (C1-C13); igcse = 0620.
# Lifted by script from the official PDFs listed in SOURCES.md (read 27 December 2026), so wording is the document's own, typos included.
# Subscripts, equations and symbols that the PDF holds as special type are lost or garbled, and ";" became ",". Open the PDF for the exact wording.
# Lifting is by table and column: a line may be a fragment, or a practical or teacher note set in the content column. The topic and skill given to each point are this project's choice.
# CAPS: DBE Circular S19 of 2026 keeps the 2023/24 teaching plans for 2027. Those plans do not list the Grade 10 hydrosphere, Grade 11 lithosphere or Grade 12 chemical industry (fertiliser) topics; they are kept here because CAPS still does.
'''
order={'nst':0,'ns':1,'caps':2,'tech':3,'egcse':4,'igcse':5}
keys=sorted(out,key=lambda k:(order[k[0]],int(re.sub(r'\D','',k[1]) or 0),int((re.match(r'C(\d+)',k[2]) or [0,0])[1])))
with open(R+'SYLLABUS_POINTS.txt','w') as f:
    f.write(hdr)
    for s,g,n in keys:
        f.write(f"{'caps' if s in('nst','ns') else s}|{g}|{n}|{';'.join(out[(s,g,n)])}\n")
sk=collections.Counter(re.search(r'>(\S+)$',p).group(1) for v in out.values() for p in v)
labs=collections.Counter(k.split('.')[0] for k in sk.elements())
print(len(raw),'points',len(sk),'skills',len(miss),'no keyword')
print('labs without points:',[l for l in P if not labs[l]])
json.dump({f'{l}.{p}':sorted({('E' if k[0]=='egcse' else 'I' if k[0]=='igcse' else k[1]) for k,v in out.items() for x in v if x.endswith(f'>{l}.{p}')}) for l in P for p,_ in P[l] if sk[f'{l}.{p}']},open('skills.json','w'))
