/* Play Logicers — the words of the pages (plan 2.4), one flat JSON file per language in words/<code>.json ({"key": "text"}).
   en.json by chat A; the eleven other launch files start as English copies for chat C to replace. A language with no file
   (or a key missing from its file) falls back to English. One import line per file below: a new language's file needs its
   line (test/test_misc.mjs fails while a file in words/ has none).
   Chat X, 23 Nov 2026: the 19 languages of waves 1 and 2 (plan 2.13, phase 2) have their files, as copies of en.json until
   the words chats (W1a, W1b, W2) write them. A file opens nothing: a language opens at its first listed game (db.js OPEN_AT;
   1 since 25 Nov 2026, it was 5).
   Plural forms (beyond 2.4, optional): every CLDR form a language has, "players_today.zero", ".one", ".two", ".few",
   ".many" (Arabic has all six; the plain key is "other"), is used when Intl.PluralRules of the language picks it and the
   language's own file has it; else the plain key. A form is never taken from English. English has "players_today.one".
   Chat Tail, 30 Nov 2026 (claude/play-big-29nov.md): the fallback is per key, never per file. The 51 languages keep whole
   files; a language of wave 4 (src/langtable.js) opens with only the page set (PAGE_SET: the words its language page, kind
   pages, game pages, the add sheet and the search sheet show), and every other key (the claim pages, the maker's form, the
   report's reasons, the email) is English until its words chat writes the whole file, on demand. A word that is English
   (missing from the file, or the file's text is the English one: the English copy a new language starts with) takes the
   English plural shapes too, by English's rules ("1 day in a row", "2 days in a row"), so English is never wrong English;
   a word in the language's own text takes the language's own forms by its own rules (pluralTag). */
import en from "../words/en.json" with { type: "json" };
import es from "../words/es.json" with { type: "json" };
import pt from "../words/pt.json" with { type: "json" };
import fr from "../words/fr.json" with { type: "json" };
import de from "../words/de.json" with { type: "json" };
import it from "../words/it.json" with { type: "json" };
import tr from "../words/tr.json" with { type: "json" };
import ru from "../words/ru.json" with { type: "json" };
import pl from "../words/pl.json" with { type: "json" };
import nl from "../words/nl.json" with { type: "json" };
import ja from "../words/ja.json" with { type: "json" };
import ko from "../words/ko.json" with { type: "json" };
/* wave 1 (chat X, 23 Nov 2026) */
import uk from "../words/uk.json" with { type: "json" };
import cs from "../words/cs.json" with { type: "json" };
import ro from "../words/ro.json" with { type: "json" };
import hu from "../words/hu.json" with { type: "json" };
import sv from "../words/sv.json" with { type: "json" };
import no from "../words/no.json" with { type: "json" };
import da from "../words/da.json" with { type: "json" };
import fi from "../words/fi.json" with { type: "json" };
import el from "../words/el.json" with { type: "json" };
import ca from "../words/ca.json" with { type: "json" };
import az from "../words/az.json" with { type: "json" };
import id from "../words/id.json" with { type: "json" };
import vi from "../words/vi.json" with { type: "json" };
/* wave 2 (chat X, 23 Nov 2026): right to left (he ar fa), Thai, Chinese in two */
import he from "../words/he.json" with { type: "json" };
import ar from "../words/ar.json" with { type: "json" };
import fa from "../words/fa.json" with { type: "json" };
import th from "../words/th.json" with { type: "json" };
import zhHans from "../words/zh-hans.json" with { type: "json" };
import zhHant from "../words/zh-hant.json" with { type: "json" };
/* wave 3 (chat S, 24 Nov 2026): the plan's 20 "later" languages, as copies of en.json (each with only the plural forms its
   grammar has: Welsh all six, Malay none) until the words chats W3a-W3d write them. Serbian and Kazakh are written in
   Cyrillic; Urdu runs right to left */
import hr from "../words/hr.json" with { type: "json" };
import sr from "../words/sr.json" with { type: "json" };
import bg from "../words/bg.json" with { type: "json" };
import sk from "../words/sk.json" with { type: "json" };
import sl from "../words/sl.json" with { type: "json" };
import lt from "../words/lt.json" with { type: "json" };
import lv from "../words/lv.json" with { type: "json" };
import et from "../words/et.json" with { type: "json" };
import eu from "../words/eu.json" with { type: "json" };
import gl from "../words/gl.json" with { type: "json" };
import cy from "../words/cy.json" with { type: "json" };
import ms from "../words/ms.json" with { type: "json" };
import fil from "../words/fil.json" with { type: "json" };
import hi from "../words/hi.json" with { type: "json" };
import bn from "../words/bn.json" with { type: "json" };
import ur from "../words/ur.json" with { type: "json" };
import ta from "../words/ta.json" with { type: "json" };
import sw from "../words/sw.json" with { type: "json" };
import kk from "../words/kk.json" with { type: "json" };
import ka from "../words/ka.json" with { type: "json" };
/* wave 4 (chat Tail, 30 Nov 2026): made by scripts/langs.mjs from src/langtable.js; do not change by hand: run the script */
/* wave4:start */
import w4_is from "../words/is.json" with { type: "json" };
import w4_fo from "../words/fo.json" with { type: "json" };
import w4_ga from "../words/ga.json" with { type: "json" };
import w4_gd from "../words/gd.json" with { type: "json" };
import w4_br from "../words/br.json" with { type: "json" };
import w4_oc from "../words/oc.json" with { type: "json" };
import w4_lb from "../words/lb.json" with { type: "json" };
import w4_fy from "../words/fy.json" with { type: "json" };
import w4_af from "../words/af.json" with { type: "json" };
import w4_sq from "../words/sq.json" with { type: "json" };
import w4_mk from "../words/mk.json" with { type: "json" };
import w4_bs from "../words/bs.json" with { type: "json" };
import w4_mt from "../words/mt.json" with { type: "json" };
import w4_be from "../words/be.json" with { type: "json" };
import w4_hy from "../words/hy.json" with { type: "json" };
import w4_la from "../words/la.json" with { type: "json" };
import w4_eo from "../words/eo.json" with { type: "json" };
import w4_yi from "../words/yi.json" with { type: "json" };
import w4_mn from "../words/mn.json" with { type: "json" };
import w4_uz from "../words/uz.json" with { type: "json" };
import w4_ky from "../words/ky.json" with { type: "json" };
import w4_tg from "../words/tg.json" with { type: "json" };
import w4_tk from "../words/tk.json" with { type: "json" };
import w4_ug from "../words/ug.json" with { type: "json" };
import w4_ps from "../words/ps.json" with { type: "json" };
import w4_ku from "../words/ku.json" with { type: "json" };
import w4_ckb from "../words/ckb.json" with { type: "json" };
import w4_sd from "../words/sd.json" with { type: "json" };
import w4_ne from "../words/ne.json" with { type: "json" };
import w4_si from "../words/si.json" with { type: "json" };
import w4_mr from "../words/mr.json" with { type: "json" };
import w4_gu from "../words/gu.json" with { type: "json" };
import w4_pa from "../words/pa.json" with { type: "json" };
import w4_te from "../words/te.json" with { type: "json" };
import w4_kn from "../words/kn.json" with { type: "json" };
import w4_ml from "../words/ml.json" with { type: "json" };
import w4_or from "../words/or.json" with { type: "json" };
import w4_as from "../words/as.json" with { type: "json" };
import w4_my from "../words/my.json" with { type: "json" };
import w4_km from "../words/km.json" with { type: "json" };
import w4_lo from "../words/lo.json" with { type: "json" };
import w4_bo from "../words/bo.json" with { type: "json" };
import w4_jv from "../words/jv.json" with { type: "json" };
import w4_su from "../words/su.json" with { type: "json" };
import w4_ceb from "../words/ceb.json" with { type: "json" };
import w4_am from "../words/am.json" with { type: "json" };
import w4_ti from "../words/ti.json" with { type: "json" };
import w4_so from "../words/so.json" with { type: "json" };
import w4_ha from "../words/ha.json" with { type: "json" };
import w4_yo from "../words/yo.json" with { type: "json" };
import w4_ig from "../words/ig.json" with { type: "json" };
import w4_zu from "../words/zu.json" with { type: "json" };
import w4_xh from "../words/xh.json" with { type: "json" };
import w4_ast from "../words/ast.json" with { type: "json" };
import w4_an from "../words/an.json" with { type: "json" };
import w4_scn from "../words/scn.json" with { type: "json" };
import w4_nap from "../words/nap.json" with { type: "json" };
import w4_vec from "../words/vec.json" with { type: "json" };
import w4_pms from "../words/pms.json" with { type: "json" };
import w4_lmo from "../words/lmo.json" with { type: "json" };
import w4_fur from "../words/fur.json" with { type: "json" };
import w4_sc from "../words/sc.json" with { type: "json" };
import w4_co from "../words/co.json" with { type: "json" };
import w4_gsw from "../words/gsw.json" with { type: "json" };
import w4_nds from "../words/nds.json" with { type: "json" };
import w4_bar from "../words/bar.json" with { type: "json" };
import w4_szl from "../words/szl.json" with { type: "json" };
import w4_csb from "../words/csb.json" with { type: "json" };
import w4_hsb from "../words/hsb.json" with { type: "json" };
import w4_wa from "../words/wa.json" with { type: "json" };
import w4_gv from "../words/gv.json" with { type: "json" };
import w4_kw from "../words/kw.json" with { type: "json" };
import w4_sco from "../words/sco.json" with { type: "json" };
import w4_rm from "../words/rm.json" with { type: "json" };
import w4_se from "../words/se.json" with { type: "json" };
import w4_kl from "../words/kl.json" with { type: "json" };
import w4_tt from "../words/tt.json" with { type: "json" };
import w4_ba from "../words/ba.json" with { type: "json" };
import w4_cv from "../words/cv.json" with { type: "json" };
import w4_ce from "../words/ce.json" with { type: "json" };
import w4_os from "../words/os.json" with { type: "json" };
import w4_ab from "../words/ab.json" with { type: "json" };
import w4_sah from "../words/sah.json" with { type: "json" };
import w4_av from "../words/av.json" with { type: "json" };
import w4_kbd from "../words/kbd.json" with { type: "json" };
import w4_xal from "../words/xal.json" with { type: "json" };
import w4_bua from "../words/bua.json" with { type: "json" };
import w4_mdf from "../words/mdf.json" with { type: "json" };
import w4_myv from "../words/myv.json" with { type: "json" };
import w4_udm from "../words/udm.json" with { type: "json" };
import w4_kv from "../words/kv.json" with { type: "json" };
import w4_vro from "../words/vro.json" with { type: "json" };
import w4_mai from "../words/mai.json" with { type: "json" };
import w4_bho from "../words/bho.json" with { type: "json" };
import w4_sa from "../words/sa.json" with { type: "json" };
import w4_dv from "../words/dv.json" with { type: "json" };
import w4_dz from "../words/dz.json" with { type: "json" };
import w4_ilo from "../words/ilo.json" with { type: "json" };
import w4_hil from "../words/hil.json" with { type: "json" };
import w4_war from "../words/war.json" with { type: "json" };
import w4_bcl from "../words/bcl.json" with { type: "json" };
import w4_pam from "../words/pam.json" with { type: "json" };
import w4_min from "../words/min.json" with { type: "json" };
import w4_ace from "../words/ace.json" with { type: "json" };
import w4_ban from "../words/ban.json" with { type: "json" };
import w4_bug from "../words/bug.json" with { type: "json" };
import w4_om from "../words/om.json" with { type: "json" };
import w4_st from "../words/st.json" with { type: "json" };
import w4_tn from "../words/tn.json" with { type: "json" };
import w4_sn from "../words/sn.json" with { type: "json" };
import w4_ny from "../words/ny.json" with { type: "json" };
import w4_rw from "../words/rw.json" with { type: "json" };
import w4_rn from "../words/rn.json" with { type: "json" };
import w4_lg from "../words/lg.json" with { type: "json" };
import w4_mg from "../words/mg.json" with { type: "json" };
import w4_wo from "../words/wo.json" with { type: "json" };
import w4_ff from "../words/ff.json" with { type: "json" };
import w4_bm from "../words/bm.json" with { type: "json" };
import w4_ee from "../words/ee.json" with { type: "json" };
import w4_ak from "../words/ak.json" with { type: "json" };
import w4_kg from "../words/kg.json" with { type: "json" };
import w4_ln from "../words/ln.json" with { type: "json" };
import w4_arz from "../words/arz.json" with { type: "json" };
import w4_kab from "../words/kab.json" with { type: "json" };
import w4_tzm from "../words/tzm.json" with { type: "json" };
import w4_ht from "../words/ht.json" with { type: "json" };
import w4_qu from "../words/qu.json" with { type: "json" };
import w4_ay from "../words/ay.json" with { type: "json" };
import w4_gn from "../words/gn.json" with { type: "json" };
import w4_nah from "../words/nah.json" with { type: "json" };
import w4_yua from "../words/yua.json" with { type: "json" };
import w4_nv from "../words/nv.json" with { type: "json" };
import w4_iu from "../words/iu.json" with { type: "json" };
import w4_cr from "../words/cr.json" with { type: "json" };
import w4_oj from "../words/oj.json" with { type: "json" };
import w4_chr from "../words/chr.json" with { type: "json" };
import w4_pap from "../words/pap.json" with { type: "json" };
import w4_jam from "../words/jam.json" with { type: "json" };
import w4_srn from "../words/srn.json" with { type: "json" };
import w4_mi from "../words/mi.json" with { type: "json" };
import w4_haw from "../words/haw.json" with { type: "json" };
import w4_sm from "../words/sm.json" with { type: "json" };
import w4_to from "../words/to.json" with { type: "json" };
import w4_fj from "../words/fj.json" with { type: "json" };
import w4_ty from "../words/ty.json" with { type: "json" };
import w4_ch from "../words/ch.json" with { type: "json" };
import w4_tpi from "../words/tpi.json" with { type: "json" };
import w4_bi from "../words/bi.json" with { type: "json" };
import w4_mh from "../words/mh.json" with { type: "json" };
import w4_na from "../words/na.json" with { type: "json" };
import w4_yue from "../words/yue.json" with { type: "json" };
import w4_nan from "../words/nan.json" with { type: "json" };
import w4_hak from "../words/hak.json" with { type: "json" };
import w4_wuu from "../words/wuu.json" with { type: "json" };
import w4_pnb from "../words/pnb.json" with { type: "json" };
import w4_ik from "../words/ik.json" with { type: "json" };
import w4_ia from "../words/ia.json" with { type: "json" };
import w4_ie from "../words/ie.json" with { type: "json" };
import w4_ltg from "../words/ltg.json" with { type: "json" };
import w4_mhr from "../words/mhr.json" with { type: "json" };
import w4_tok from "../words/tok.json" with { type: "json" };
import w4_jbo from "../words/jbo.json" with { type: "json" };
import w4_pau from "../words/pau.json" with { type: "json" };
import w4_com from "../words/com.json" with { type: "json" };
import w4_git from "../words/git.json" with { type: "json" };
import w4_str from "../words/str.json" with { type: "json" };
import w4_pqm from "../words/pqm.json" with { type: "json" };
import w4_kld from "../words/kld.json" with { type: "json" };
import w4_bcj from "../words/bcj.json" with { type: "json" };
import w4_mzs from "../words/mzs.json" with { type: "json" };
import w4_grc from "../words/grc.json" with { type: "json" };
import w4_crh from "../words/crh.json" with { type: "json" };
import w4_gom from "../words/gom.json" with { type: "json" };
import w4_ks from "../words/ks.json" with { type: "json" };
import w4_pdc from "../words/pdc.json" with { type: "json" };
import w4_bal from "../words/bal.json" with { type: "json" };
import w4_aii from "../words/aii.json" with { type: "json" };
import w4_smj from "../words/smj.json" with { type: "json" };
import w4_sma from "../words/sma.json" with { type: "json" };
import w4_sje from "../words/sje.json" with { type: "json" };
import w4_izh from "../words/izh.json" with { type: "json" };
import w4_aqc from "../words/aqc.json" with { type: "json" };
import w4_nus from "../words/nus.json" with { type: "json" };
import w4_pyu from "../words/pyu.json" with { type: "json" };
import w4_nkr from "../words/nkr.json" with { type: "json" };
import w4_ess from "../words/ess.json" with { type: "json" };
import w4_mic from "../words/mic.json" with { type: "json" };
import w4_crg from "../words/crg.json" with { type: "json" };
import w4_kut from "../words/kut.json" with { type: "json" };
import w4_dih from "../words/dih.json" with { type: "json" };
import w4_akz from "../words/akz.json" with { type: "json" };
import w4_mxp from "../words/mxp.json" with { type: "json" };
import w4_zku from "../words/zku.json" with { type: "json" };
import w4_mpj from "../words/mpj.json" with { type: "json" };
const W4 = { is: w4_is, fo: w4_fo, ga: w4_ga, gd: w4_gd, br: w4_br, oc: w4_oc, lb: w4_lb, fy: w4_fy, af: w4_af, sq: w4_sq, mk: w4_mk, bs: w4_bs, mt: w4_mt, be: w4_be, hy: w4_hy, la: w4_la, eo: w4_eo, yi: w4_yi, mn: w4_mn, uz: w4_uz, ky: w4_ky, tg: w4_tg, tk: w4_tk, ug: w4_ug, ps: w4_ps, ku: w4_ku, ckb: w4_ckb, sd: w4_sd, ne: w4_ne, si: w4_si, mr: w4_mr, gu: w4_gu, pa: w4_pa, te: w4_te, kn: w4_kn, ml: w4_ml, or: w4_or, as: w4_as, my: w4_my, km: w4_km, lo: w4_lo, bo: w4_bo, jv: w4_jv, su: w4_su, ceb: w4_ceb, am: w4_am, ti: w4_ti, so: w4_so, ha: w4_ha, yo: w4_yo, ig: w4_ig, zu: w4_zu, xh: w4_xh, ast: w4_ast, an: w4_an, scn: w4_scn, nap: w4_nap, vec: w4_vec, pms: w4_pms, lmo: w4_lmo, fur: w4_fur, sc: w4_sc, co: w4_co, gsw: w4_gsw, nds: w4_nds, bar: w4_bar, szl: w4_szl, csb: w4_csb, hsb: w4_hsb, wa: w4_wa, gv: w4_gv, kw: w4_kw, sco: w4_sco, rm: w4_rm, se: w4_se, kl: w4_kl, tt: w4_tt, ba: w4_ba, cv: w4_cv, ce: w4_ce, os: w4_os, ab: w4_ab, sah: w4_sah, av: w4_av, kbd: w4_kbd, xal: w4_xal, bua: w4_bua, mdf: w4_mdf, myv: w4_myv, udm: w4_udm, kv: w4_kv, vro: w4_vro, mai: w4_mai, bho: w4_bho, sa: w4_sa, dv: w4_dv, dz: w4_dz, ilo: w4_ilo, hil: w4_hil, war: w4_war, bcl: w4_bcl, pam: w4_pam, min: w4_min, ace: w4_ace, ban: w4_ban, bug: w4_bug, om: w4_om, st: w4_st, tn: w4_tn, sn: w4_sn, ny: w4_ny, rw: w4_rw, rn: w4_rn, lg: w4_lg, mg: w4_mg, wo: w4_wo, ff: w4_ff, bm: w4_bm, ee: w4_ee, ak: w4_ak, kg: w4_kg, ln: w4_ln, arz: w4_arz, kab: w4_kab, tzm: w4_tzm, ht: w4_ht, qu: w4_qu, ay: w4_ay, gn: w4_gn, nah: w4_nah, yua: w4_yua, nv: w4_nv, iu: w4_iu, cr: w4_cr, oj: w4_oj, chr: w4_chr, pap: w4_pap, jam: w4_jam, srn: w4_srn, mi: w4_mi, haw: w4_haw, sm: w4_sm, to: w4_to, fj: w4_fj, ty: w4_ty, ch: w4_ch, tpi: w4_tpi, bi: w4_bi, mh: w4_mh, na: w4_na, yue: w4_yue, nan: w4_nan, hak: w4_hak, wuu: w4_wuu, pnb: w4_pnb, ik: w4_ik, ia: w4_ia, ie: w4_ie, ltg: w4_ltg, mhr: w4_mhr, tok: w4_tok, jbo: w4_jbo, pau: w4_pau, com: w4_com, git: w4_git, str: w4_str, pqm: w4_pqm, kld: w4_kld, bcj: w4_bcj, mzs: w4_mzs, grc: w4_grc, crh: w4_crh, gom: w4_gom, ks: w4_ks, pdc: w4_pdc, bal: w4_bal, aii: w4_aii, smj: w4_smj, sma: w4_sma, sje: w4_sje, izh: w4_izh, aqc: w4_aqc, nus: w4_nus, pyu: w4_pyu, nkr: w4_nkr, ess: w4_ess, mic: w4_mic, crg: w4_crg, kut: w4_kut, dih: w4_dih, akz: w4_akz, mxp: w4_mxp, zku: w4_zku, mpj: w4_mpj };
/* wave4:end */
import { LANG, htmlLang, numTag } from "./langs.js";
import { PAGE_SET } from "./pageset.js";

export const WORDS = { en, es, pt, fr, de, it, tr, ru, pl, nl, ja, ko,
  uk, cs, ro, hu, sv, no, da, fi, el, ca, az, id, vi,
  he, ar, fa, th, "zh-hans": zhHans, "zh-hant": zhHant,
  hr, sr, bg, sk, sl, lt, lv, et, eu, gl, cy, ms, fil, hi, bn, ur, ta, sw, kk, ka, ...W4 };
export const KEYS = Object.keys(en);
export { PAGE_SET };
/* the languages whose file must hold every key (the 51 of 2.13); a wave-4 language's file holds the page set */
export const FULL = new Set(Object.keys(WORDS).filter((c) => !LANG.get(c) || LANG.get(c).group !== "wave4"));

/* a language's words: its own file over English */
const cache = new Map();
export function wordsOf(lang) {
  let w = cache.get(lang);
  if (!w) { w = Object.assign({}, en, WORDS[lang] || {}); cache.set(lang, w); }
  return w;
}
/* one word */
export const word = (lang, key) => wordsOf(lang)[key] ?? en[key] ?? key;

/* a number as the language writes it (1,234 / 1.234 / 1 234 / ١٬٢٣٤ / ۱٬۲۳۴: its own digits, langs.js numTag) */
export function num(lang, n) {
  try { return new Intl.NumberFormat(numTag(lang)).format(n); } catch (x) { return String(n); }
}
/* the locale whose plural rules pick a language's forms: its own tag, or null where CLDR has no plural rules for it (a row of
   wave 4 with plural "-"; Intl.PluralRules would answer with the runtime's own language) */
export function pluralTag(lang) {
  const l = LANG.get(lang);
  return l && l.plural === "-" ? null : htmlLang(lang);
}
/* is this word English on this language's page? (missing from its file, or the file's text is the English one: a new language's
   English copy) -> its plural forms are English's, picked by English's rules */
export const isEnglish = (lang, key) => lang !== "en" && (!WORDS[lang] || WORDS[lang][key] === undefined || WORDS[lang][key] === en[key]);
/* the key for n: "players_today.one" when the language says "one" for n and the file has that form */
export function pluralKey(lang, key, n) {
  if (isEnglish(lang, key)) return pluralKey("en", key, n);
  let cat = "other";
  const tag = pluralTag(lang);
  try { if (tag) cat = new Intl.PluralRules(tag).select(n); } catch (x) { /* other */ }
  const own = WORDS[lang] || en;                    // a plural form comes only from the language's own file, never from English
  return cat !== "other" && own[key + "." + cat] !== undefined ? key + "." + cat : key;
}
/* "{n} players today" split around the number: [before, after] (the number may sit anywhere in a language's sentence) */
export function aroundN(lang, key, n) {
  const s = word(lang, pluralKey(lang, key, n));
  const i = s.indexOf("{n}");
  return i < 0 ? [s + " ", ""] : [s.slice(0, i), s.slice(i + 3)];
}
export const withN = (lang, key, n) => word(lang, pluralKey(lang, key, n)).replace("{n}", num(lang, n));

/* the words of the claim pages (claim.), the maker's form (maker.) and the To tell email (mail.) (chat N, 22 Nov 2026): only
   those pages carry them in their data, so the other pages stay small */
export const OWN_WORDS = /^(claim|maker|mail)\./;
/* a word with its marks filled: fill("es", "mail.on", { game, play, page }); a mark it is not given stays as it is */
export const fill = (lang, key, marks) => word(lang, key).replace(/\{([a-z]+)\}/g, (m, k) => (marks && Object.prototype.hasOwnProperty.call(marks, k) ? String(marks[k]) : m));
/* the language of a page that has none of its own (the maker's form, a claim link that works no more): the first of the
   browser's languages (Accept-Language, by its q order) that has a whole words file (FULL: since chat Tail, a language of wave 4
   holds only the page set, and the form's words would all be English), else English */
export function bestLang(header) {
  const tags = String(header || "").split(",").map((p, i) => {
    const [t, ...rest] = p.trim().split(";");
    const q = rest.map((x) => x.trim()).find((x) => x.startsWith("q="));
    return { t: t.trim().toLowerCase(), q: q ? parseFloat(q.slice(2)) : 1, i };
  }).filter((x) => x.t && x.t !== "*" && x.q > 0).sort((a, b) => b.q - a.q || a.i - b.i);
  for (const { t } of tags) {
    const base = t.split("-")[0];
    const c = base === "zh" ? (/-(tw|hk|mo|hant)\b/.test(t) ? "zh-hant" : "zh-hans") : base === "nb" || base === "nn" ? "no" : base === "tl" ? "fil" : base;
    if (FULL.has(t)) return t;                     // a language whose file holds the form's words (chat Tail: not a page-set-only one)
    if (FULL.has(c)) return c;
  }
  return "en";
}
