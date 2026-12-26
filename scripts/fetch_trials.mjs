// Build-time (online) fetch of the trials snapshot for the Evidence pack. Output: crates/genome-data/data/evidence/src/trials.json
// Source: ClinicalTrials.gov API v2 (public domain, NIH/NLM). Run, then: node scripts/make_evidence_pack.mjs <version>
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const BASE = 'https://clinicaltrials.gov/api/v2/studies';
const get = q => JSON.parse(execFileSync('curl', ['-s', '-m', '40', '--fail', `${BASE}?${q}`], { encoding: 'utf8', maxBuffer: 20e6 }));
// Match the trial's own list of conditions, in these words only. The site's normal search is too wide: "cervical cancer" also finds head and neck cancer.
const COND = {
  'sickle cell disease': '"sickle cell"', 'breast cancer': '"breast cancer" OR "breast carcinoma" OR "breast neoplasms"', 'lung cancer': '"lung cancer" OR "lung carcinoma" OR "lung neoplasms" OR NSCLC OR SCLC',
  'colorectal cancer': '"colorectal cancer" OR "colorectal carcinoma" OR "colorectal neoplasms" OR "colon cancer" OR "rectal cancer"', 'cervical cancer': '"cervical cancer" OR "cervical carcinoma" OR "cervix cancer" OR "uterine cervical neoplasms"',
  'prostate cancer': '"prostate cancer" OR "prostatic neoplasms" OR "prostate carcinoma" OR "prostate adenocarcinoma"', tuberculosis: 'tuberculosis OR TB', 'HIV infections': 'HIV', malaria: 'malaria',
  'type 2 diabetes': '"type 2 diabetes" OR "diabetes mellitus, type 2" OR T2DM OR "type 2 diabetes mellitus"', hypertension: 'hypertension OR "high blood pressure"', hemophilia: 'hemophilia OR haemophilia', 'cystic fibrosis': '"cystic fibrosis"',
};
const NOT = { hypertension: 'pulmonary OR portal OR ocular OR intracranial OR glaucoma' };
const CONDITIONS = [
  ['sickle cell disease', 'Sickle cell disease'], ['breast cancer', 'Breast cancer'], ['lung cancer', 'Lung cancer'], ['colorectal cancer', 'Colorectal cancer'],
  ['cervical cancer', 'Cervical cancer'], ['prostate cancer', 'Prostate cancer'], ['tuberculosis', 'Tuberculosis'], ['HIV infections', 'HIV'],
  ['malaria', 'Malaria'], ['type 2 diabetes', 'Type 2 diabetes'], ['hypertension', 'High blood pressure'], ['hemophilia', 'Haemophilia'], ['cystic fibrosis', 'Cystic fibrosis'],
];
const FIELDS = 'NCTId,BriefTitle,OverallStatus,Phase,LeadSponsorName,EnrollmentCount,StartDate,InterventionName,StudyType';
const out = { source: 'ClinicalTrials.gov (NIH/NLM), public data', fetched: new Date().toISOString().slice(0, 10), note: 'Information only. Not a recommendation to join a trial and not medical advice.', conditions: [] };
for (const [q, label] of CONDITIONS) {
  const adv = 'filter.advanced=' + encodeURIComponent(`AREA[StudyType]INTERVENTIONAL AND AREA[Condition]EXPANSION[Term](${COND[q]})` + (NOT[q] ? ` AND NOT AREA[Condition](${NOT[q]})` : ''));
  const base = adv + '&filter.overallStatus=RECRUITING';
  const total = get(`${base}&pageSize=1&countTotal=true`).totalCount;
  const za = get(`${base}&query.locn=${encodeURIComponent('South Africa')}&pageSize=1&countTotal=true`).totalCount;
  const sz = get(`${base}&query.locn=${encodeURIComponent('Eswatini OR Swaziland')}&pageSize=1&countTotal=true`).totalCount;
  const all = adv;
  const everZa = get(`${all}&query.locn=${encodeURIComponent('South Africa')}&pageSize=1&countTotal=true`).totalCount;
  const everSz = get(`${all}&query.locn=${encodeURIComponent('Eswatini OR Swaziland')}&pageSize=1&countTotal=true`).totalCount;
  const list = get(`${base}&pageSize=12&fields=${FIELDS}&sort=${encodeURIComponent('StartDate:desc')}`).studies.map(s => {
    const p = s.protocolSection;
    return { nct: p.identificationModule.nctId, title: p.identificationModule.briefTitle, status: p.statusModule.overallStatus, phase: p.designModule?.phases || [], sponsor: p.sponsorCollaboratorsModule?.leadSponsor?.name || '', enrollment: p.designModule?.enrollmentInfo?.count ?? null, start: p.statusModule.startDateStruct?.date || '', interventions: (p.armsInterventionsModule?.interventions || []).slice(0, 3).map(i => i.name) };
  });
  out.conditions.push({ id: q, label, recruiting_total: total, recruiting_south_africa: za, recruiting_eswatini: sz, ever_south_africa: everZa, ever_eswatini: everSz, studies: list });
  console.log(label, total, 'ZA', za, 'SZ', sz, 'ever ZA', everZa, 'ever SZ', everSz, 'listed', list.length);
}
writeFileSync(join(root, 'crates/genome-data/data/evidence/src/trials.json'), JSON.stringify(out, null, 1));
