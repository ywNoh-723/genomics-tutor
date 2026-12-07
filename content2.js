/* 유전체학 기말 튜터 · 학습 내용 2 (W12–W15) + 단원 간 연결(LINKS) + 큰 흐름(PATHS) */
SECS.push(
/* ======================= W12 Mobile elements & recombination ======================= */
{id:"w12-te", ch:4, s:"전이인자와 이동 경로", t:"전이인자: 유전체의 절반을 만든 움직이는 DNA", en:"Transposable elements & routes into a genome",
 sum:"Human genome(~3.1 Gb)의 **~46%**가 TE 유래다. TE는 **DNA transposon**(transposase, DNA→DNA), **retrotransposon**(RT, DNA→RNA→DNA), **retrovirus**(RT + integrase)라는 세 경로로 들어오고, 이동 방식은 **conservative**(위치만 이동)와 **replicative**(copy 증가)로 나뉜다.",
 pts:[
  "**Transposon** = genome 내 한 위치에서 다른 위치로 이동(transposition)할 수 있는 DNA segment.",
  "대부분은 ancient fossil, 일부만 active하거나 재활성화 가능. **Paradox**: host에 이익이 없어도 자기 copy 수를 늘릴 수 있다.",
  "TE insertion이 원인인 질병(cancer, autoimmune 등) **약 100예**.",
  "**삽입의 결과**: gene이나 regulatory DNA에 들어가면 새 allele·regulatory site·mutation. Exon 사이 삽입 → 전사·RNA processing 교란.",
  "**세 경로**: DNA transposon(DNA → DNA, transposase) / Retrotransposon(DNA → RNA → DNA, reverse transcriptase) / Retrovirus(RNA → DNA → integration, RT + integrase). RNA intermediate는 retro 계열만.",
  "**Conservative**: excision + reinsertion → copy number 불변. **Replicative**: 원본 유지 + copy 삽입 → copy number 증가. 원핵 DNA transposon은 두 방식 모두 가능."
 ],
 tbl:{cap:"세 가지 유입 경로", h:["종류","경로","효소"], r:[["DNA transposon","DNA → DNA","transposase"],["Retrotransposon","DNA → RNA → DNA","reverse transcriptase"],["Retrovirus","RNA → DNA → integration","reverse transcriptase + integrase"]]},
 trap:["TE 비율은 '약 46% (45–50%)'로 쓰면 두 슬라이드 모두 만족.","Copy number를 늘리는 것은 **replicative**."],
 src:"W12 p.2–8, 31"},

{id:"w12-class", ch:4, s:"TE 분류: LTR·LINE·SINE", t:"Class I vs Class II, LINE·SINE·Alu", en:"TE classification",
 sum:"**Class I**(retrotransposon)은 copy-and-paste, **Class II**(DNA transposon)는 cut-and-paste. LINE-1은 RT를 스스로 만드는 autonomous 요소이고, **Alu**(SINE)는 RT가 없어 LINE-1 기계를 빌려 100만 copy 넘게 퍼졌다.",
 pts:[
  "**LTR element(ERV)**: 양 끝 long terminal repeat, retrovirus처럼 RT encode. LTR은 RNA copy를 dsDNA로 reverse transcription하는 데 핵심. 복제 과정이 viral replication과 유사(transcription → RT → reintegration).",
  "**ERV** = germline으로 유전되는 retroviral sequence: germline 감염 → chromosome integration → 자손 전달 → 세대에 걸쳐 축적. 'Genetic fossils of infections'. Mammalian LTR element 대부분은 decayed viral retroelement.",
  "**LINE-1**: RT(ORF2)·EN encode, **LTR 없음**, **RNA Pol II**로 전사. 오직 LINE-1만 transpose 가능; 대부분 **truncated** — RT가 항상 완전한 copy를 만들지 못하기 때문.",
  "**SINE**: gene 없음, **RT 없음**, **RNA Pol III**로 전사, LINE의 RT를 빌림.",
  "**Alu**: **7SL RNA** 유래, **약 300 nt**, **primate-specific** SINE. LINE-1 ORF2p가 RT + endonuclease 제공. Nonautonomous인데 100만 copy 이상 — 'A successful genomic parasite can itself support other parasites'.",
  "**Autonomous**: 자기 transposition machinery 정보 보유(LINE-1, Ac). **Nonautonomous**: 이동에 필요한 서열은 있지만 단백질이 없어 partner 것을 빌림(Alu ← LINE-1, Ds ← Ac)."
 ],
 tbl:{cap:"TE 분류 (W12 p.7–11, 16, 18)", h:["종류","경로","효소","LTR","전사","Human genome","자율성"], r:[["LTR/ERV","DNA→RNA→DNA","RT (자체)","있음","—","8%","autonomous(일부)"],["LINE-1","DNA→RNA→DNA","RT, EN (ORF1/2)","없음","Pol II","LINE 20% (L1 17.5%)","autonomous"],["SINE (Alu)","DNA→RNA→DNA","없음 (L1 차용)","없음","Pol III","SINE 13% (Alu 10.5%)","nonautonomous"],["DNA transposon","DNA→DNA (cut-paste)","transposase","없음 (ITR)","—","3%","Ac 자율 / Ds 비자율"]]},
 trap:["Alu는 ORF2·RT가 **없다**.","LINE = Pol II, SINE = Pol III.","짝: **Alu – LINE-1**, **Ds – Ac**."],
 sa:[["LINE copy 대부분이 truncated인 이유는?","LINE-1의 reverse transcriptase가 RNA를 3′ 끝부터 역전사하다 도중에 멈추는 경우가 많아, 항상 완전한 길이의 copy를 만들지 못하기 때문이다. 그래서 5′ 쪽이 잘린 비활성 copy가 대부분이다."],["ERV가 자손에게 유전되려면 어떤 조건이 필요한가?","Retrovirus가 germline 세포(정자·난자를 만드는 세포)를 감염해 그 chromosome에 integration되어야 한다. 그래야 자손의 모든 세포에 전달되고 세대를 거쳐 축적된다."]],
 src:"W12 p.9–18"},

{id:"w12-dnatp", ch:4, s:"DNA transposon·Ac/Ds·P", t:"DNA 전이인자: 옥수수 Ac/Ds와 초파리 P element", en:"DNA transposons, Ac/Ds, hybrid dysgenesis",
 sum:"DNA transposon은 RNA 중간체 없이 transposase로 이동한다. 옥수수에서 **Ds**는 **Ac**의 transposase가 있어야 빠져나와 kernel에 반점을 만들고, 초파리 **P element**는 repressor 없는 세포질에서 날뛰어 자손을 불임으로 만든다.",
 pts:[
  "원핵에 흔함: **insertion sequence(IS)**, 양 끝 **inverted terminal repeat**.",
  "Eukaryote에선 덜 흔하고, human DNA transposon은 대부분 inactive — transposase 비기능, 필수 말단 서열 변이. 식물에 더 흔함(maize Ac/Ds).",
  "**Ac/Ds**: C gene(wild type) → pigmented. c-m(Ds)만, Ac 없음 → **colorless**(Ds가 C gene 안에 고정). c-m(Ds) + Ac → **spotted kernel**(Ds가 빠져나간 세포 clone만 색 회복, somatic variegation).",
  "**P element**: P⁺ 개체의 cytoplasm에는 전이 **repressor**가 있다.",
  "Female P⁺ × male P⁻ → 수정란에 repressor 있음 → 정상.",
  "**Male P⁺ × female P⁻** → 수정란 세포질에 repressor 없음 → transposition 폭발 → **sterile** (hybrid dysgenesis). 슬라이드: female lab fly(P⁻) × male wild fly(P⁺)."
 ],
 tbl:{cap:"P element 교배 결과", h:["암컷 (세포질 제공)","수컷","결과"], r:[["P⁺","P⁻","정상 (repressor 있음)"],["P⁻ (lab)","P⁺ (wild)","sterile — hybrid dysgenesis"],["P⁺","P⁺","정상"],["P⁻","P⁻","정상 (P element 없음)"]]},
 trap:["불임은 **어미가 P⁻, 아비가 P⁺**일 때. Repressor는 난자 세포질로 전달되기 때문.","Ac가 없으면 Ds는 움직이지 못해 colorless."],
 sa:[["Ac 유무에 따라 c-m(Ds) 옥수수 kernel 표현형이 어떻게 달라지는지 설명하시오.","Ds가 색소 유전자 C 안에 끼어 있어 C가 망가진 상태다. Ac가 없으면 Ds는 nonautonomous라 빠져나올 수 없어 모든 세포가 무색(colorless). Ac가 있으면 Ac의 transposase로 일부 체세포에서 Ds가 빠져나가 C 기능이 회복되고, 그 세포의 clone이 색을 띠어 반점(spotted) kernel이 된다."]],
 src:"W12 p.21–24"},

{id:"w12-func", ch:4, s:"TE의 기능·방어·질병", t:"TE는 쓰레기인가: 조절 요소, 검출, 방어, 질병", en:"TE-derived regulation, detection, defense & disease",
 sum:"일부 TE는 **promoter·enhancer·TF binding site**가 되어 새 조절 회로를 만든다. 세포는 **DNA methylation, H3K9me3 chromatin, piRNA–PIWI** 세 층으로 TE를 억누르고, 새 삽입은 질병을 일으키기도 한다.",
 pts:[
  "ENCODE 분석 하나에서 human candidate cis-regulatory element의 **~25%가 TE 유래**. 단, TE 유래 신호가 있다고 모든 insertion이 functional인 것은 아니다.",
  "**검출의 어려움**: 반복 서열의 short read는 여러 위치에 mapping(multi-mapping) → 삽입 위치 모호. **Long read**는 unique flank + insertion을 한 read로 span → 위치 고정, population 내 TE 변이 분석 가능.",
  "**Genome defense** — DNA 수준: CpG methylation으로 TE locus 전사 감소. Chromatin 수준: **H3K9me3, KRAB/KAP1** → 접근 제한. RNA 수준: **piRNA–PIWI**, 특히 germ cell에서 TE transcript 표적.",
  "**1988**: de novo **LINE-1** insertion이 **F8(factor VIII)** exon 14를 교란 — 서로 무관한 **hemophilia A** 환자 2명.",
  "**Brain**의 transposon hopping → 일란성 쌍둥이도 유전적으로 다른 뇌세포를 가질 수 있음(somatic variation)."
 ],
 tbl:{cap:"TE 억제 층위", h:["층위","기전"], r:[["DNA","CpG methylation → 전사 감소"],["Chromatin","H3K9me3, KRAB/KAP1 → 접근 제한"],["RNA (small RNA)","piRNA–PIWI, germ cell의 TE transcript 표적"]]},
 trap:["Germ cell의 small-RNA 방어 = **piRNA–PIWI** (miRNA 아님).","Short read의 문제 = multi-mapping, long read의 장점 = unique flank까지 span."],
 src:"W12 p.19–20, 25–28"},

{id:"w12-hr", ch:4, s:"상동재조합 모델", t:"상동재조합: Holliday, DSB 모델, gene conversion", en:"Homologous recombination",
 sum:"**HR**은 긴 상동 서열 사이, **site-specific**은 수 bp 짧은 서열 사이의 재조합이며, **transposition**은 재조합을 이용한 DNA 이동이다. HR의 1차 역할은 감수분열 교차보다 **DNA repair**이고, **DSB model**이 gene conversion(3:1)을 설명한다.",
 flow:["Double-strand cut","Exonuclease가 절단 가닥 trimming (3′ 돌출)","Strand invasion","Strand extension (DNA synthesis)","Ligase → 2개의 Holliday junction","Resolution → mismatch repair"],
 pts:[
  "**HR**: meiosis crossing over 담당, 그러나 **primary cellular role = DNA repair**.",
  "**Site-specific**: phage genome의 bacterial chromosome 삽입 등. **Transposition**: 재조합의 한 종류가 아니라 재조합을 이용한 이동, 결과는 segment의 위치 이동.",
  "**Holliday model**: 양쪽 DNA에 nick → strand 교환 → Holliday structure → branch migration → chi form. **Meselson–Radding**: 한 분자에만 single-strand nick으로 시작 [그림 해석].",
  "**Resolution**: horizontal vs vertical 절단이 매우 다른 결과(patch vs splice/reciprocal exchange).",
  "**Gene conversion**: yeast ascus 4 spore가 정상 2:2인데 **3:1** — 한 allele이 다른 allele로 '복사'. Holliday model로는 설명 불가 → **DSB model**.",
  "**HR in repair**: DNA Pol이 cyclobutyl dimer를 만나면 가장 가까운 정상 영역으로 jump → gap을 parent polynucleotide에서 recombination으로 메움. Bypass 불가 시 daughter strand 종결 → fork stall·reverse → 두 daughter 사이 duplex → 손상 안 된 daughter를 template로 연장."
 ],
 tbl:{cap:"재조합 유형", h:["유형","상동 길이","대표 예"], r:[["Homologous recombination","긴 상동 서열","감수분열 crossing over, DSB repair"],["Site-specific recombination","수 bp의 짧은 공통 서열","λ attP–attB, Cre/loxP"],["Transposition","재조합 이용, 상동 불필요","TE 이동"]]},
 trap:["Gene conversion 분리비 = **3:1** (정상 2:2).","HR의 primary role은 crossing over가 아니라 **DNA repair**."],
 sa:[["Homologous recombination, site-specific recombination, transposition을 비교하시오.","HR은 긴 상동 서열을 가진 두 DNA 사이의 교환으로 DNA 복구와 감수분열 교차를 담당한다. Site-specific recombination은 광범위한 상동성 없이 짧은(수십 bp) 공통 서열을 특정 recombinase가 인식해 일어난다(λ integration, Cre/loxP). Transposition은 재조합 반응을 이용해 DNA segment가 다른 위치로 이동하는 과정으로 표적과의 상동성이 필요 없다."],["Gene conversion으로 3:1 분리비가 나오는 원리를 DSB model로 설명하시오.","한 염색분체의 DSB 양끝이 잘려 나가고(trimming), 3′ 단일가닥이 상동 염색분체로 침입해 그 서열을 template로 새로 합성한다. 그 결과 잘린 쪽의 원래 allele 정보가 상대 allele 서열로 대체되어, 4개 spore 중 3개가 같은 allele을 갖는 3:1이 된다(heteroduplex의 mismatch repair도 기여)."]],
 src:"W12 p.29–36"},

{id:"w12-ssr", ch:4, s:"부위 특이적 재조합", t:"부위 특이적 재조합: λ integration과 Cre/loxP", en:"Site-specific recombination",
 sum:"광범위한 상동성 없이 **매우 짧은 공통 서열**을 가진 두 DNA 사이의 재조합. λ는 **attP–attB**로 E. coli 염색체에 끼어들고, P1 파지의 **Cre**는 **34 bp loxP** 두 개만 있으면 그 사이를 재조합한다.",
 pts:[
  "**Phage λ**: lysogenic cycle에서 attP(λ)–attB(E. coli) 사이 재조합으로 integration (W11 λ switch와 연결).",
  "**Phage P1 Cre/loxP**: Cre recombinase **하나만** 필요, **34 bp** target(loxP/loxB) 인식.",
  "**응용**: tissue-specific knockout(특정 조직에서만 Cre 발현 → floxed 유전자 제거), GM plant 제작."
 ],
 trap:["loxP 길이 = **34 bp**."],
 src:"W12 p.37–38"},

/* ======================= W13 Mutations and DNA repair ======================= */
{id:"w13-basic", ch:5, s:"돌연변이 기본 개념", t:"돌연변이 vs 손상, 생식세포 vs 체세포", en:"Mutation basics",
 sum:"**DNA damage**는 화학적·구조적 lesion이고, **mutation**은 딸세포로 복사되는 영구적 서열 변화다. 손상이 복구되면 돌연변이는 생기지 않는다. Germline mutation은 자손에게, somatic mutation은 조직 mosaic으로.",
 pts:[
  "Mutation = genetic variation의 원천. 서로 다른 서열 = **allele**, chromosome상 위치 = **locus**.",
  "**Polymorphism**: population에서 **>1%** 빈도의 variant. 일부는 질환, 대부분은 영향 없음. Mobile element 삽입, expanded repeat도 원인.",
  "**DNA damage**: 산화 염기, UV dimer, strand break. 'A chemical lesion is not necessarily a permanent sequence change.' 복구되면 예방, 잘못 복사되면 고정.",
  "**Germline**: egg/sperm으로 자손에 전달. Newborn 1명당 de novo SNV **약 70개**, 대부분 부모에게서 물려받지 않음, parental age에 따라 변함.",
  "**Somatic**: 한 세포에서 시작된 clone → tissue mosaic. 우리 몸은 somatic mutation의 mosaic patchwork.",
  "**Cancer = 진화 과정**: founder clone → subclone, growth·therapy resistance 이점 clone 선택. **Driver**(fitness 영향) vs **passenger**(단순 축적)."
 ],
 trap:["UV dimer는 mutation이 아니라 **damage**.","Polymorphism 기준은 **1% 초과**."],
 src:"W13 p.2–6, 32"},

{id:"w13-rep", ch:5, s:"복제 오류와 정확도", t:"복제 오류와 정확도를 지키는 세 단계", en:"Replication errors & fidelity",
 sum:"효소 없는 주형 합성은 오류율 5–10%로 부정확하다. **Nucleotide selection → proofreading(3′→5′ exonuclease) → mismatch repair**를 거쳐 E. coli 전체 오류율은 **1/10¹⁰–10¹¹**까지 내려간다.",
 flow:["Nucleotide selection: 잘못된 짝은 3′ 말단에 붙기 전 거부","Proofreading: 3′→5′ exonuclease로 제거 → 1/10⁷","Mismatch repair: 새 가닥의 unpaired 위치 scan → 1/10¹⁰–10¹¹"],
 pts:[
  "**Replication error**: proofreading을 피한 자발적 mismatch. 교정되지 않으면 grand-daughter 분자 하나가 영구 mutation.",
  "**Mutagen**: parent DNA와 반응해 base-pairing 능력을 바꾸는 chemical·radiation.",
  "**Tautomerism**: 각 염기는 dynamic equilibrium 상태의 두 tautomer로 존재; 드문 tautomer일 때 잘못 짝지음 → 자발적 point mutation. 5-Bromouracil은 tautomeric shift 확률이 더 높다."
 ],
 tbl:{cap:"단계별 오류율", h:["단계","오류율"], r:[["효소 없는 합성","5–10%"],["+ selection + proofreading (E. coli)","1/10⁷"],["+ mismatch repair","1/10¹⁰–1/10¹¹"]]},
 trap:["Proofreading = DNA polymerase의 **3′→5′** exonuclease.","MMR까지 포함한 전체 = **10⁻¹⁰–10⁻¹¹**."],
 sa:[["DNA polymerase의 정확도를 높이는 두 기전과, 전체 오류율을 더 낮추는 시스템은?","① Nucleotide selection: 들어오는 nucleotide가 잘못 짝지으면 3′ 말단에 붙기 전에 거부. ② Proofreading: polymerase의 3′→5′ exonuclease가 잘못 붙은 nucleotide를 제거(E. coli ~1/10⁷). 이후 mismatch repair가 새로 복제된 가닥의 mismatch를 찾아 제거·재합성해 전체 오류율을 1/10¹⁰–10¹¹로 낮춘다."]],
 src:"W13 p.7–10"},

{id:"w13-type", ch:5, s:"돌연변이의 종류와 효과", t:"점돌연변이, indel, 반복 확장, 돌연변이율", en:"Point mutations, indels, repeat expansion, rates",
 sum:"단일 염기 치환은 synonymous·nonsynonymous·nonsense·readthrough로 나뉘고, indel은 frameshift를, **replication slippage**는 trinucleotide repeat 확장 질환을 일으킨다. Non-coding 변이는 발현의 시기·장소를 바꾸며, loss-of-function은 대부분 **recessive**다.",
 pts:[
  "**Synonymous**: 아미노산 불변(GGC→GGA, Gly). **Nonsynonymous**: 아미노산 변화(→ ATA, Ile). **Nonsense**: stop codon 생성(TAA). **Readthrough**: stop codon → 아미노산 codon(TTA, Leu).",
  "**Indel**: coding region에서 frameshift 가능. **Replication slippage** → trinucleotide repeat expansion disease.",
  "**Mutation rate**: gene 수준 **10⁻⁴–10⁻⁷ per locus per cell division**. 이유 ① gene 크기(somatostatin 1,480 bp vs DMD >2 Mb — 큰 gene = 큰 표적) ② **hot spot**(대표: CG dinucleotide).",
  "**Noncoding variant**: enhancer variant → cell-type specific activity 변화, promoter variant → 전사 증감, splice-site variant → exon inclusion 변화. Regulatory sequence 결실 → uncontrolled transcription, core promoter 결실 → no transcription.",
  "**LOF가 대부분 recessive인 이유**: heterozygote의 다른 chromosome이 정상 copy를 가지기 때문 (예외: haploinsufficiency, W15)."
 ],
 tbl:{cap:"Repeat expansion 질환", h:["Gene (위치)","Repeat","정상 → 질환","질환"], r:[["HTT (exon 1)","CAG","6–29 → 36–180","Huntington's disease (polyglutamine)"],["FMR1 (5′-UTR)","CGG","6–50 → 200–4,000","Fragile X syndrome"],["DMPK (3′-UTR)","CTG","—","Myotonic dystrophy"],["FXN (intron 1)","GAA","—","Friedreich's ataxia"]]},
 trap:["TAA로 바뀌면 **nonsense**, stop이 아미노산으로 바뀌면 **readthrough**.","Polyglutamine(CAG)은 coding, 나머지 반복은 UTR·intron에도 있다."],
 src:"W13 p.11–14, 20–21"},

{id:"w13-mutagen", ch:5, s:"돌연변이원·CpG·UV", t:"화학적·물리적 돌연변이원", en:"Mutagens, methylated CpG & UV",
 sum:"Mutagen은 ① **염기 유사체**로 잘못 쓰이거나 ② DNA와 **직접 반응**하거나 ③ 세포가 돌연변이원을 만들게 하는 **간접** 방식으로 작용한다. 메틸화 C의 탈아미노화와 UV pyrimidine dimer가 대표 손상이다.",
 pts:[
  "① **Base analog**: 5-Bromouracil = thymine analog, tautomeric shift ↑.",
  "② **Deaminating agent**: nitrous acid, sodium bisulfite. Adenine → **hypoxanthine**은 T 대신 **C**와 짝.",
  "③ **간접**: 세포가 mutagenic chemical을 합성하게 함.",
  "**Methylated CpG hotspot**: unmethylated C → deamination → **U** — DNA 안의 U는 쉽게 인식되어 U:G 복구. 그러나 **5mC → T**는 정상 염기라 인식이 어려움 → T:G mismatch → 복제 후 T:A 고정 → **C→T transition hotspot**.",
  "**UV**: 인접 pyrimidine을 dimer로 — **cyclobutyl dimer**, **(6-4) photoproduct**. 주로 deletion mutation으로 이어짐. Helix distortion → **NER**로 복구."
 ],
 trap:["5mC 탈아미노 → **T** (U가 아니다) → 그래서 놓치기 쉽다.","Hypoxanthine의 짝 = **C**."],
 sa:[["Mutagen이 mutation을 일으키는 세 가지 방식은?","① Base analog로 복제 때 기질로 잘못 쓰임(5-bromouracil). ② DNA와 직접 반응해 염기 구조를 바꿈(nitrous acid·bisulfite의 deamination 등). ③ 간접적으로 세포가 mutagenic chemical을 만들게 함."]],
 src:"W13 p.15–19"},

{id:"w13-repair", ch:5, s:"DNA 복구 경로", t:"DNA 복구: direct, BER, NER, MMR, DSB", en:"DNA repair pathways",
 sum:"복구는 **direct, excision(BER·NER), mismatch, break** 네 범주. 작은 염기 손상은 **DNA glycosylase**로 시작하는 BER, 나선을 비트는 UV dimer는 **UvrABC**의 NER(12 nt 절제), 이중가닥 절단은 빠르지만 부정확한 **NHEJ** 또는 sister chromatid를 쓰는 정확한 **HR**.",
 flow:["E. coli NER: UvrAB trimer가 helix distortion 인식","UvrA 이탈, UvrC 부착","UvrB·UvrC가 양쪽 절단","DNA helicase II가 12 nt 제거","DNA Pol I + ligase로 메움"],
 pts:[
  "**Direct**: 손상 nucleotide를 직접 되돌림; nick은 DNA ligase가 연결.",
  "**Excision**: 대부분의 손상은 이 방식.",
  "**BER**: DNA glycosylase가 N-glycosidic bond를 끊음 → **AP site**. Short-patch(1 nt 교체) / long-patch(최대 10 nt). 3 pathways: AP endonuclease 5′ cut / glycosylase(lyase) 3′ cut / long patch(Pol δ/ε, FEN1). Gap filling: DNA Pol I 또는 β + ligase.",
  "**NHEJ**: 끝을 직접 이어 붙임 → small indel 가능. **HR**: sister chromatid를 template → 정확.",
  "DSB 원인: ionizing radiation, chemical mutagen. Protein kinase가 DSB를 알려 복구까지 cell cycle arrest.",
  "**DNA damage response**: ATM/ATR signaling → Pause(checkpoint) / Repair / Cell fate(지속 손상 시 arrest, senescence, death)."
 ],
 tbl:{cap:"DNA repair 경로 비교", h:["경로","인식/개시","제거 범위","특징"], r:[["Direct","—","없음","nick은 ligase"],["BER","DNA glycosylase → AP site","1 nt / ≤10 nt","작은 염기 손상"],["NER (E. coli)","UvrAB가 helix distortion 인식","12 nt","UV dimer 등"],["MMR","새 가닥의 unpaired base","excised segment","결손 시 MSI"],["NHEJ","DSB 끝","—","small indel 가능"],["HR","DSB","—","sister chromatid template, 정확"]]},
 trap:["BER 개시 = **DNA glycosylase** (UvrAB는 NER).","NER 절제 = **12 nt**, BER long-patch ≤10 nt, loxP 34 bp와 헷갈리지 말 것."],
 sa:[["NHEJ와 HR을 '사용하는 정보'와 '정확도'로 비교하시오.","NHEJ는 template 없이 절단된 두 끝을 직접 이어 붙여 빠르지만 끝 처리 과정에서 작은 insertion/deletion이 생길 수 있어 부정확하다. HR은 sister chromatid(상동 서열)를 template로 잃어버린 정보를 복사해 오므로 정확하다(복제 후 sister가 있을 때 가능)."]],
 src:"W13 p.22–29"},

{id:"w13-msi", ch:5, s:"Microsatellite·MSI", t:"Microsatellite와 미세부수체 불안정성", en:"Microsatellites & MSI",
 sum:"**Microsatellite(STR)**는 짧은 motif의 반복이며, allele은 repeat unit과 반복 수로 정의된다. **MMR 결손**이면 반복 길이가 불안정해지는 **MSI**가 나타나고, MSI 종양은 돌연변이 부담이 커 면역관문억제제에 잘 반응한다.",
 pts:[
  "예: GGGGGGGGG(mononucleotide), ATATAT(dinucleotide).",
  "Allele 정의 기준: ① **repeat unit** ② **repeat 수(길이)**.",
  "Human genome에 **2.1 million** microsatellite region (T2T-CHM13v2.0).",
  "**MSI** 관련 MMR gene: **MLH1, MSH2, MSH6, PMS2**.",
  "MSI tumor: **high mutation burden** → immune checkpoint inhibitor에 대체로 favorable response."
 ],
 trap:["MSI의 원인은 NER이 아니라 **MMR** 결손."],
 sa:[["Microsatellite allele을 정의하는 두 기준과 MSI가 의미하는 repair 결손은?","Repeat unit(반복되는 motif의 종류)과 repeat 수(길이). MSI는 mismatch repair(MMR; MLH1, MSH2, MSH6, PMS2) 결손으로 replication slippage가 교정되지 않아 반복 길이가 변하는 상태다."]],
 src:"W13 p.30–33"},

/* ======================= W14-1 How genomes evolve ======================= */
{id:"w141-origin", ch:6, s:"생명의 기원·RNA world", t:"생명의 기원과 RNA 세계", en:"Origins: RNA world to DNA genome",
 sum:"RNA는 정보 저장과 촉매를 모두 할 수 있어(**ribozyme**) 최초 생명의 유전체였을 가능성이 크다. RNA phosphodiester bond가 불안정해 정보는 더 안정한 **DNA**로 옮겨졌고, 거의 모든 생물의 **genetic code가 같다**는 사실은 단일 기원의 근거다.",
 flow:["초기 대기 + spark discharge → amino acid","RNA world: ribozyme이 촉매 + 자기복제","첫 coding RNA","Ribonucleotide 환원 + reverse transcription","첫 DNA genome (분리된 분자 → chromosome)"],
 pts:[
  "Mutation과 recombination이 genome 진화의 수단; 여러 genome 비교로 과정을 추론. 접근은 imprecise하지만 hard data에 기반.",
  "**초기 대기 실험** [그림 해석]: methane, ammonia, hydrogen, water vapor + spark discharge → amino acid 생성 → 생명 구성 분자가 비생물적으로 생길 수 있음. 연대: Big Bang ~14 Bya, solar system ~4.6, 첫 cells ~3.5 Bya.",
  "**RNA world 근거**: protein은 촉매는 하지만 self-replication 불가, polynucleotide는 template가 됨, **ribozyme은 촉매 + self-replicating 둘 다**.",
  "**Ribozyme 3반응**: ① self-cleavage(Group I·II·III intron, 일부 virus genome) ② 다른 RNA cleavage(**RNase P**) ③ peptide bond 합성(**ribosome의 rRNA**).",
  "**첫 coding RNA 두 시나리오**: ① ribozyme 자체가 catalytic + coding 이중 기능(adaptor RNA가 amino acid 운반) ② ribozyme이 별도 coding molecule 합성.",
  "**RNA → DNA**: RNA phosphodiester bond의 **상대적 불안정성** → ribonucleotide 환원으로 deoxyribonucleotide, reverse transcription으로 첫 coding DNA. 전환은 거의 필연적. 첫 DNA genome은 각각 한 protein을 지정하는 분리된 분자 → 이후 연결.",
  "**생명은 유일한가**: 초기 생화학적 진화는 여러 번 병렬적으로 일어났겠지만, 현재 생물은 **single origin**. 근거: 특정 triplet이 특정 amino acid를 지정할 **화학적 필연성이 없는데도** genetic code가 거의 모든 생물에서 동일."
 ],
 trap:["Peptide bond 합성 ribozyme = **rRNA** (RNase P의 protein subunit 아님).","RNA → DNA 이유 = RNA의 **불안정성**."],
 src:"W14-1 p.2–9"},

{id:"w141-dup", ch:6, s:"유전자 중복의 운명", t:"복잡해지는 유전체와 중복 유전자의 운명", en:"Gene duplication: fates, globins, Hox",
 sum:"새 유전자를 얻는 길은 ① **기존 유전자 중복** ② **다른 종에서 획득**. 중복 후 두 copy 모두 선택압을 받으면 비슷하게 유지되고, 한쪽만 받으면 다른 쪽은 돌연변이를 쌓아 **pseudogene**이 되거나 **새 기능**을 얻는다. Globin family와 Hox cluster가 대표 증거.",
 pts:[
  "형태 진화에 genome 진화가 동반; 계통수를 올라갈수록 복잡한 genome. 진화 = '진보'로 보는 것은 위험. 복잡성 지표 하나 = gene number. 연대[그림]: 첫 eukaryote ~1,400 MYa, multicellular algae ~900, Cambrian ~500.",
  "**중복 유전자 운명**: 산물 증가가 이득 → 두 copy 모두 selective pressure → 비슷하게 유지. 이득 없음 → 한 copy만 pressure, 다른 copy는 무작위 mutation → **degrade(pseudogene)** 또는 **새 기능**.",
  "**Globin superfamily**: 하나의 ancestral globin(~800 MYr)에서 반복 중복 → neuroglobin, cytoglobin, myoglobin, α-globins, β-globins(α/β 분기 ~450 MYr)[그림]. Multigene family = 과거 중복이 잦았다는 증거. 관계는 nucleotide similarity로 추론. Mammalian β-globin 비교로 loss, conversion, fusion, triplication까지 추론.",
  "**Hox**: HOX-C cluster의 8개 gene은 일련의 중복으로 생김. 대부분 vertebrate는 **Hox cluster 4개** — vertebrate lineage에서 개별 gene이 아니라 **cluster 전체가 두 번** 중복. Fish·salmonid는 추가 중복과 cluster loss."
 ],
 trap:["Hox cluster가 4개인 이유 = cluster 전체의 **2회 중복**(개별 gene 4회 중복 아님)."],
 sa:[["Gene duplication 후 두 copy가 맞을 수 있는 운명을 selective pressure와 연결해 설명하시오.","① 산물이 많아지는 것이 이득이면 두 copy 모두 선택압을 받아 서로 비슷하게 유지된다. ② 이득이 없으면 한 copy만 선택압을 받고 다른 copy는 자유롭게 돌연변이를 쌓는다 → 대개 기능을 잃은 pseudogene이 되고, ③ 드물게 새로운 기능을 얻어 새 유전자가 된다."]],
 src:"W14-1 p.10–14"},

{id:"w141-mech", ch:6, s:"중복 기전·WGD·분절 중복", t:"유전자 중복의 기전: retrogene, 전체 유전체 중복, 분절 중복", en:"Mechanisms of duplication",
 sum:"중복은 **unequal crossing over**, unequal sister chromatid exchange, 복제 오류, **retrotransposition**, **whole-genome duplication**으로 일어난다. 과거 WGD는 '동시에 생긴 중복 + 순서가 보존된 block'으로 판정하고, **segmental duplication**은 1–400 kb, >90% identity, ≤50 copy로 정의한다.",
 pts:[
  "(A) **Unequal crossing over**: homologous chromosome의 repeat가 어긋나게 정렬. (B) Unequal sister chromatid exchange. (C) DNA replication 오류.",
  "**Retrogene**: mRNA가 reverse transcription되어 재삽입. 보통 promoter가 없어 **pseudogene**이 되지만, 기존 gene의 **promoter 옆**에 들어가면 기능하는 retrogene. mRNA 유래라 **intron 없음**.",
  "**Whole-genome duplication**: human의 whole chromosome duplication은 lethal이거나 Down syndrome 같은 질환. Aberrant meiosis → diploid gamete → **autopolyploidy**. 여분 gene은 필수가 아니라 생존을 해치지 않고 변할 수 있어 복잡성 증가의 잠재력.",
  "**판정 기준**: ① 중복 gene의 상당 부분이 **동시에** 생김 ② 중복 gene set이 **block**으로 남고 각 copy의 **gene order가 비슷**. Vertebrate ~550·~450 MYr 두 번, teleost ~310, salmonid ~90 MYr[그림].",
  "**Segmental duplication**: **1–400 kb, identity >90%, genome에 최대 50번**. Repetitive element(Alu 등)는 copy가 너무 많아 제외. Human duplicate 대부분 **interchromosomal**. Human은 identity >98% duplicate 비율이 mouse보다 높음 → great ape 분기 전 최근 burst. Brain development gene 중복과 연관 가능성(?)."
 ],
 trap:["Retrogene = intron **없음** + 기존 promoter 옆 삽입이 필요.","Segmental duplication 수치: 1–400 **kb**, >90%, ≤50."],
 sa:[["Segmental duplication의 정의를 쓰고 Alu 같은 반복 요소가 제외되는 이유는?","길이 1–400 kb, 서열 identity 90% 초과, genome에 최대 50번까지 존재하는 중복. Alu 같은 repetitive element는 수십만~백만 copy로 너무 많이 퍼져 있어 '소수 copy의 큰 덩어리 중복'이라는 정의에 맞지 않으므로 따로 분류한다."]],
 src:"W14-1 p.15–20"},

{id:"w141-novel", ch:6, s:"LGT·도메인 셔플링", t:"새 기능의 다른 원천: LGT, 도메인 셔플링, 엑손 이론", en:"Lateral gene transfer, domain shuffling, exon theory",
 sum:"원핵은 환경 DNA를 쉽게 흡수해 **lateral gene transfer**가 흔하다. 진핵에서는 exon 단위의 **domain duplication**과 **domain shuffling**이 새 단백질을 만들고, 이는 exon이 domain에 대응한다는 **exon theory**와 이어진다.",
 pts:[
  "**LGT**: 다른 종에서 gene 획득. Prokaryote에서 흔함(환경 DNA 흡수), eukaryote에서는 훨씬 덜 중요.",
  "**Domain duplication**: Col1a2(collagen) 52 exon 중 **42개**가 Gly-X-Y repeat → exon 중복으로 구조 domain 반복.",
  "**Domain shuffling — TPA**(tissue plasminogen activator): finger module(**fibronectin** 유래, fibrin 결합) + growth factor domain(**EGF** gene 유래) + kringle(**plasminogen** 유래, fibrin clot 결합).",
  "**Exon theory**: 첫 DNA genome은 각각 한 coding RNA에서 온 짧은 gene들 → small polypeptide → multisubunit protein → 이후 intron으로 이어진 discontinuous gene → multidomain single-subunit protein[그림].",
  "**Epigenome의 진화**: segmental duplication의 parent·daughter CpG island 메틸화 패턴, histone modification, nucleosome positioning이 비슷 → **DNA 서열이 chromatin modification 패턴 결정에 큰 역할**."
 ],
 trap:["TPA: finger–fibronectin, growth factor–EGF, kringle–plasminogen."],
 sa:[["Segmental duplication 두 copy가 비슷한 epigenome pattern을 보인다는 관찰이 의미하는 것은?","중복된 두 copy는 같은 DNA 서열을 가지므로, 비슷한 메틸화·히스톤 변형·nucleosome 배치를 보인다는 것은 DNA 서열 자체가 chromatin modification 패턴을 결정하는 데 큰 역할을 한다는 뜻이다(서열이 후성유전 상태를 일부 지정)."]],
 src:"W14-1 p.21–26"},

{id:"w141-human", ch:6, s:"인간·침팬지·고인류", t:"최근 600만 년: 침팬지, 네안데르탈, 데니소바", en:"Human evolution & paleogenomics",
 sum:"인간과 침팬지는 약 **600만 년 전** 갈라졌고 coding DNA identity는 **98.5%**다. 고대 DNA는 유럽에서 네안데르탈과 **소량의 교배**, 아시아의 **Denisovan** 존재를 보여 준다.",
 pts:[
  "분기 후 human lineage: Australopithecus와 Homo 두 genus.",
  "**Coding DNA identity 98.5%**. Human protein-coding gene의 **29%**가 chimpanzee와 동일.",
  "Gene order·chromosome 모양 거의 동일. **Human chromosome 2 = chimpanzee의 두 chromosome**(융합). Human 23쌍 vs chimpanzee 24쌍.",
  "**Neanderthal–modern European** divergence가 Neanderthal–modern African보다 약간 작음 → 유럽 공존 시 **소량 interbreeding**.",
  "**Denisovans** = Asian version of Neanderthals, ancient DNA로 확인.",
  "Admixture[그림]: Neanderthal → non-African **1.5–2.1%**, Denisovan → Asia ~0.2%, Oceania **3–6%**, Denisovan → Neanderthal >0.5%, unknown hominin → Denisovan 0.5–8.0%.",
  "⚠ W14-2의 mtDNA 결과('Neandertal은 현대 유럽인의 조상이 아님')와 모순 아님: mtDNA lineage는 남지 않았지만 nuclear genome엔 일부 섞였다.",
  "**오늘날의 다양성**: mutation·recombination으로 계속 진화 → 모든 개인은 고유한 genome(약 **10 million SNPs**)."
 ],
 trap:["'Gene order가 크게 달라 비교가 어렵다'는 틀림 — 거의 동일.","Neanderthal이 유럽인의 '직계 조상'은 아니다."],
 sa:[["W14-2의 mtDNA 결과와 W14-1의 nuclear genome 결과를 함께 설명하시오.","Neandertal mtDNA는 현대인 mtDNA cluster 밖에 있어 현대 유럽인의 모계 조상이 아니다. 그러나 nuclear genome 비교에서는 비아프리카인에게 1.5–2.1%의 Neanderthal 서열이 있어 소량의 교배가 있었다. 즉 Neandertal의 mtDNA lineage는 현대인에게 남지 않았지만(drift 등으로 소실), 교배를 통해 nuclear DNA 일부가 전해졌다."]],
 src:"W14-1 p.27–30"},

/* ======================= W14-2 Molecular phylogenetics ======================= */
{id:"w142-basic", ch:7, s:"분자계통학의 전제", t:"분자계통학의 전제와 분자 데이터의 장점", en:"Principles of molecular phylogenetics",
 sum:"Genome이 mutation의 **점진적 축적**으로 진화한다면 서열 차이는 공통조상 이후의 시간을 반영한다. **3개 이상**의 서열을 비교해 관계를 재구성하며, 분자 데이터는 형태 형질의 함정(수렴진화 등)을 대규모 데이터로 극복한다.",
 pts:[
  "Molecular phylogenetics는 DNA sequencing보다 **수십 년 앞서** 시작(초기엔 단백질 등).",
  "**Linnaean taxonomy**: morphological feature로 분류. Tree of life: 기존 종에서 새 종이 반복적으로 갈라짐.",
  "**Convergent evolution**: 같은 형질이 서로 다른 lineage에서 독립적으로(새와 박쥐의 wings).",
  "**Ancestral character state**: 먼 공통조상이 가진 상태(5 toes). **Derived**: 더 최근 공통조상에서 진화(말의 1 toe). 이런 anomaly 때문에 large dataset 필요.",
  "**분자 데이터 장점**: ① 한 실험으로 많은 character ② state가 **모호하지 않음** ③ 숫자로 바꿔 수학·통계 분석 쉬움.",
  "**DNA > protein**: synonymous change는 아미노산에 드러나지 않음(예: CTT→TTT만 Leu→Phe)."
 ],
 trap:["새·박쥐 날개 = **convergent**.","'Convergent evolution의 영향을 전혀 받지 않는 형태 정보'는 분자 데이터 장점이 아니다(형태 정보가 아님)."],
 src:"W14-2 p.2–5"},

{id:"w142-tree", ch:7, s:"계통수 읽기", t:"계통수 용어: root, outgroup, clade, gene tree", en:"Tree terminology",
 sum:"**Unrooted tree**는 관계만, **rooted tree**는 공통조상(root)과 진화 방향까지 보여 준다. Root는 먼저 갈라진 **outgroup**으로 정한다. **Gene tree**의 분기는 speciation보다 먼저 일어날 수 있다.",
 pts:[
  "구성: branch, **internal node**(= ancestral gene), **external node**(현재 서열).",
  "4개 서열의 unrooted tree 하나 → root 위치에 따라 서로 다른 rooted tree **5개** 가능[그림].",
  "**Outgroup**: 분석 group보다 먼저 갈라진 서열. 예: human·chimp·gorilla·orangutan을 **baboon**으로 rooting — fossil record상 baboon이 네 종의 공통조상보다 먼저 갈라졌기 때문. 외부 정보(화석)가 필요.",
  "**Monophyletic**: single common ancestor에서 유래. **Clade**: monophyletic 서열들의 group. **Paraphyletic**: clade 일부 구성원을 **제외**한 group. **Polyphyletic**: **서로 다른** ancestral sequence에서 유래.",
  "Branch 위 숫자(95, 85 등) = bootstrap 값[그림 해석].",
  "**Gene tree vs species tree**: gene tree = allele 분기(mutation), species tree = population 분리(speciation). Mutation이 speciation보다 **먼저** 일어날 수 있어 clock 추정 시점이 실제보다 이를 수 있다. Allele loss는 tree 모양도 바꿀 수 있음."
 ],
 tbl:{cap:"Group 용어", h:["용어","정의"], r:[["Monophyletic","하나의 공통조상에서 유래"],["Clade","monophyletic 서열들로 이루어진 group"],["Paraphyletic","clade의 일부 구성원을 제외한 group"],["Polyphyletic","서로 다른 조상 서열에서 유래한 group"]]},
 sa:[["Monophyletic, paraphyletic, polyphyletic group을 한 줄씩 정의하시오.","Monophyletic: 한 공통조상과 그 자손을 모두 포함한 group(clade). Paraphyletic: 공통조상은 하나지만 그 clade의 일부 구성원을 뺀 group. Polyphyletic: 서로 다른 조상에서 유래한 구성원을 묶은 group."]],
 src:"W14-2 p.6–9"},

{id:"w142-recon", ch:7, s:"계통수 재구성 4단계", t:"정렬 → 거리 → neighbor-joining → bootstrap → 분자시계", en:"Tree reconstruction",
 sum:"① 서열 **alignment** ② **distance matrix**와 **neighbor-joining**으로 tree 변환 ③ **bootstrap**으로 정확도 평가 ④ **molecular clock**으로 분기 연대. 두 서열 차이 x는 두 lineage가 나눠 쌓은 것이라 lineage당 **x/2**.",
 flow:["Alignment (homologous 위치 맞춤)","Tree 변환: distance matrix → neighbor-joining","정확도 평가: bootstrap","연대 부여: molecular clock"],
 pts:[
  "**Alignment**: 핵심 질문 = 두 서열이 homologous인가? Indel이 있으면 gap 위치가 여러 곳 가능해 어려움. **Dot plot**: 대각선 = 일치, point mutation은 대각선 끊김, indel은 대각선 이동.",
  "**Distance matrix** 예: 1–2 = 0.20, 1–3 = 0.05, 1–4 = 0.15, 2–3 = 0.15, 2–4 = 0.05, 3–4 = 0.10 → 가장 가까운 쌍(1–3, 2–4)이 먼저 묶임.",
  "**Neighbor-joining**: 출발점 = **star tree**(모든 서열이 중앙 한 node). 이웃 두 서열(예: G, H)을 떼어 한 node로 묶고 반복.",
  "**Bootstrap**: 원래 alignment에서 **column을 무작위(복원) 추출**해 새 alignment 여러 개 → 같은 tree가 다시 나오는지로 정확도 평가. 숫자 = 재현 비율(%)[외부].",
  "**Molecular clock**: substitution이 일정 속도라는 가정. Fossil로 보정 — **human–orangutan 13 MYr**. 두 서열 차이 x → lineage당 x/2 → lineage당 백만 년당 **x/(2×13) = x/26**.",
  "주의: mutation이 speciation보다 앞서면 시점이 틀릴 수 있음."
 ],
 trap:["4단계 순서: alignment → tree → **정확도(bootstrap)** → **clock**.","Bootstrap은 새 서열을 sequencing하는 것이 아니라 **column 재추출**.","답 x/26: 2로 나누는 이유는 두 lineage가 독립적으로 변이를 쌓기 때문."],
 sa:[["Molecular clock에서 두 서열 간 substitution 수를 2로 나누는 이유는?","두 서열의 차이는 공통조상 이후 두 lineage가 각각 독립적으로 쌓은 substitution의 합이다. 따라서 한 lineage가 쌓은 양은 그 절반(x/2)이고, 이를 분기 시간으로 나눠야 lineage당 속도가 된다(human–orangutan이면 x/(2×13))."]],
 src:"W14-2 p.10–15"},

{id:"w142-app", ch:7, s:"영장류 관계·AIDS 기원", t:"적용 ①: 인간–영장류 관계와 AIDS의 기원", en:"Applications: primates & HIV",
 sum:"세 종 서열이 너무 비슷해(<3%) 데이터마다 tree가 달랐지만, 14개 분자 데이터를 합쳐 **인간–침팬지가 가장 가깝다**는 결론을 얻었다. HIV/SIV tree는 AIDS가 **침팬지에서 인간으로** 넘어와 소수 바이러스에서 퍼졌음을 보여 준다.",
 pts:[
  "mtDNA data와 DNA–DNA hybridization data가 서로 다른 tree → 원인: 세 종의 DNA가 **<3%** 차이.",
  "**Combined molecular datasets(14개)** → human–chimpanzee가 가장 가까움. Human–chimp 분기 **4.6–5.0 MYr**, gorilla 분기와의 간격 0.3–2.8 MYr.",
  "**HIV-1M**: unrooted tree 한쪽 끝에서 **star처럼** 퍼짐 → 전 세계 유행은 소수(아마 1개)의 virus에서 시작.",
  "Virus가 **chimpanzee → human**으로 종간 전파.",
  "끊기지 않은 **긴 branch** → 유행 전 **latent period**.",
  "**HIV-2**는 HIV-1과 **독립적으로** 전파(sooty mangabey SIV와 가까움)."
 ],
 trap:["HIV-2는 HIV-1M에서 유래한 것이 **아니다**."],
 src:"W14-2 p.16–17"},

{id:"w142-human", ch:7, s:"인류 선사", t:"적용 ②: 인류의 기원과 이동", en:"Human prehistory",
 sum:"종 내부는 유전적으로 매우 비슷하므로 **가장 변이가 큰 서열**(HLA, microsatellite, mtDNA)을 쓴다. **mtDNA RFLP**는 140,000–290,000년 전 아프리카의 공통조상을 가리켜 **Out of Africa**를 지지하고, Neandertal mtDNA는 현대 유럽인의 조상이 아님을 보였다.",
 pts:[
  "**변이 큰 marker**: ① multiallelic gene(**HLA**) ② **microsatellite** — mutation이 아니라 replication slippage로 진화(W13) ③ **mtDNA** — mitochondria에 repair system이 많이 없어 substitution이 빠르게 축적.",
  "공통 배경: 가장 오래된 prehuman fossil은 모두 Africa; hominid는 1 million years ago 이전에 Africa 밖으로; **Homo erectus**가 처음 퍼진 hominid.",
  "**Multiregional**: fossil skull·bone 근거, 지역 population이 분리된 채 각각 Homo sapiens로 진화.",
  "**Out of Africa**: **mitochondrial RFLP** 근거, 공통조상 mtDNA가 **140,000–290,000 years ago** Africa → ~0.1 MYr에 H. sapiens가 퍼지며 다른 지역 H. erectus를 대체.",
  "**Neandertal mtDNA**: Europe 300k–30k years ago 거주. 뼈 400 mg → fragmented mtDNA 약 1,300 copies → PCR. 서열이 **modern human cluster 밖** → 현대 유럽인의 조상 아님.",
  "**유럽 농경 전파**: wave of advance model(농부가 이주하며 토착민 대체). 95개 nuclear gene allele frequency → Middle East → northeast Europe gradient → **대규모 이주** 시사. mtDNA haplogroup → 대부분 lineage ~50,000년 전 기원, ~9,000년 전 유입은 소수 → 소수 **'pioneers'**가 농경 전파."
 ],
 tbl:{cap:"인류 기원 가설", h:["가설","근거","내용"], r:[["Multiregional","fossil skull·bone","각 지역 H. erectus → H. sapiens"],["Out of Africa","mitochondrial RFLP","140,000–290,000 ya Africa 기원 후 대체"]]},
 trap:["Out of Africa 근거 = **mtDNA RFLP**, multiregional 근거 = **fossil**.","Nuclear gene → 대규모 이주, mtDNA → 소수 pioneers (반대 결론)."],
 sa:[["Intraspecific 연구에서 가장 variable한 서열을 써야 하는 이유와 그런 marker 3가지는?","같은 종 안에서는 개체 간 서열이 매우 비슷해 변이가 적은 서열로는 차이를 구분할 정보가 부족하기 때문. Marker: HLA 같은 multiallelic gene, microsatellite(replication slippage로 빠르게 변함), mitochondrial DNA(repair가 약해 substitution이 빠름)."],["유럽 농경 전파에 대해 nuclear gene과 mtDNA haplogroup 분석의 결론을 비교하시오.","95개 nuclear gene의 allele frequency는 Middle East에서 northeast Europe으로 이어지는 gradient를 보여 농부들의 대규모 이주(wave of advance)를 시사했다. 반면 mtDNA haplogroup은 대부분 lineage가 약 5만 년 전 기원이고 9,000년 전 유입된 것은 소수여서, 소수의 pioneer가 농경을 전파하고 토착민이 이를 받아들였다고 해석한다."]],
 src:"W14-2 p.18–24"},

/* ======================= W15 Medical genetics & AI ======================= */
{id:"w15-mut", ch:8, s:"돌연변이의 임상적 결과", t:"돌연변이의 분자적·임상적 결과", en:"Molecular & clinical consequences of mutation",
 sum:"주요 돌연변이 유형은 missense, nonsense, frameshift, promoter, splice-site. **Gain-of-function**은 우성 질환, **loss-of-function**은 열성 질환과 **haploinsufficiency**, 비정상 산물이 정상 산물을 방해하면 **dominant negative**. Sickle cell과 cystic fibrosis가 대표 사례.",
 pts:[
  "Mutation은 genetic variation의 궁극적 원천. 키·혈압·피부색 같은 형질과 질환 상태 모두 포함. 대부분은 표현형 효과 없음; 임상적으로 중요한 것은 주로 **coding DNA와 regulatory sequence**의 변이.",
  "**GOF**: 때로 dominant disease. **LOF**: recessive disease, 그리고 **haploinsufficiency**(정상 산물 50%로는 부족) 질환.",
  "**Dominant negative**: 비정상 단백질이 정상 단백질의 기능을 방해.",
  "**Sickle cell disease**: β-globin의 **single missense** mutation(6번 Glu → Val; GAG → GTG). Hemoglobin이 응집 → 낮은 산소 분압에서 적혈구가 낫 모양 → 적혈구보다 좁은 모세혈관을 통과하지 못함 → anemia, tissue infarction, 감염.",
  "**Cystic fibrosis**: **CFTR** = cAMP-regulated **chloride channel**(상피세포 막). 폐·췌장·소화계 손상. CFTR locus에 **약 2,000개** 돌연변이 → 환자의 구체적 돌연변이로 중증도 예측 가능."
 ],
 tbl:{cap:"기능 변화와 유전 양상", h:["유형","의미","유전 양상"], r:[["Gain-of-function","새 기능·과기능","때로 dominant"],["Loss-of-function","기능 상실","recessive (heterozygote는 정상 copy)"],["Haploinsufficiency","정상 산물 50%로는 부족","LOF인데 dominant"],["Dominant negative","비정상 산물이 정상 산물 방해","dominant"]]},
 trap:["LOF인데 우성으로 나타나면 → **haploinsufficiency** 또는 dominant negative.","Sickle cell = missense(Glu6Val), CFTR = Cl⁻ channel."],
 src:"W15-1 slide 2–6"},

{id:"w15-inh", ch:8, s:"유전 양상·다인자 질환", t:"단일 유전자 유전과 다인자 유전", en:"Mendelian & multifactorial inheritance",
 sum:"상염색체 **우성**: 보통 환자 × 정상 → 자녀 위험 **1/2**. 상염색체 **열성**: 부모가 대개 둘 다 보인자 → **1/4** 환자, 1/2 보인자. 키·혈압 같은 **다인자** 형질은 많은 유전·환경 요인의 합으로 정규분포를 이루고, 있다/없다 질환은 **threshold model**로 설명한다.",
 pts:[
  "**Autosomal dominant**: 개별 질환은 드물어 환자끼리 결혼은 드묾 → 대부분 unaffected parent × affected heterozygote → recurrence risk **1/2**. 예: postaxial polydactyly.",
  "**Autosomal recessive**: heterozygous carrier가 affected homozygote보다 훨씬 흔함 → 환자의 부모는 보통 둘 다 carrier → 자녀 1/4 정상, 1/2 보인자, 1/4 환자. 예: oculocutaneous albinism.",
  "**Polygenic** = 여러 유전자의 합. 환경까지 더해지면 **multifactorial**. Quantitative trait(혈압 등)는 additive 효과로 **정규분포**.",
  "키 모델: 1 locus → 3 표현형(AA, Aa, aa), 2 loci → 5 표현형, 다수 요인 → 정규분포.",
  "**Threshold model**: 질환 liability가 집단에 분포; 높은 쪽일수록 위험 allele·환경 요인이 많고, **threshold를 넘어야** 발병.",
  "**Hypertension**: 심장병·뇌졸중·신장병 위험인자. Heritability **30–50%**. **>1,000,000명** genome scan → **>900 genes**, 각 효과는 작지만 합치면 유전 위험의 상당 부분. Renin–angiotensin system 등 구성 요소 연구."
 ],
 trap:["AD: 환자 × 정상 = 1/2. AR: 보인자 × 보인자 = 1/4 환자.","Loci가 늘수록 표현형 종류가 늘어(3 → 5) 정규분포에 가까워진다."],
 src:"W15-1 slide 7–13"},

{id:"w15-det", ch:8, s:"변이 검출 방법", t:"DNA 수준의 변이와 검출 방법", en:"Detecting variation: SNP, STR, CNV",
 sum:"변이의 세 형태: **SNP/SNV**(한 염기), **STR**(microsatellite 반복 수), **CNV**(>500–1,000 bp copy 수). STR은 PCR + 전기영동/capillary로 길이를 재어 **법의학**에 쓰고, 제한효소 부위 소실(MstII), sequencing, microarray, high-throughput sequencing으로 변이를 찾는다.",
 pts:[
  "**SNP/SNV**: 개인 간 염기가 다른 위치.",
  "**STR**: 1–10 bp microsatellite 반복 수가 다른 polymorphism. allele이 많아 **forensics·gene mapping**에 매우 유용.",
  "**CNV**: 500–1,000 bp보다 큰 서열이 haploid genome에 0~12개 이상. 사람은 누구나 **최소 100개 CNV**에 heterozygous.",
  "**STR 검출**: 해당 부위 증폭·표지 → 길이별 전기영동. 법의학: 여러 STR을 함께 분석해 false match 감소, capillary gel → **electropherogram**의 peak 위치 = allele 길이(bp).",
  "**MstII**: CCTNAGG 인식. Sickle mutation(GAG→GTG)이 MstII 부위를 없애 더 긴 **1.3 kb** 단편이 생김.",
  "**Microarray**: oligonucleotide probe에 표지 DNA hybridization → 한 칩으로 **1~수백만 SNP**.",
  "**High-throughput sequencing**: 수백만 단편을 동시에; read가 각 염기를 **40–50번** 덮고 reference에 정렬.",
  "**Sickle cell과 자연선택**: homozygote는 일찍 사망하지만 heterozygote는 **P. falciparum malaria**에 저항(기생충이 잘 못 삶) → 아프리카·지중해에서 높은 빈도 유지. 기전(Haque & Engwerda 2011): HbS → free heme↑ → Nrf2가 **HO-1** 유도 → CO가 병원성 CD8⁺ T cell 반응·산화 손상 억제."
 ],
 tbl:{cap:"변이의 세 형태", h:["종류","크기","특징·용도"], r:[["SNP/SNV","1 염기","microarray로 수백만 개 분석"],["STR","1–10 bp 반복 단위","allele 다양 → 법의학, gene mapping"],["CNV","> 500–1,000 bp","0~12+ copies, 개인당 ≥100개 heterozygous"]]},
 trap:["Sickle cell 변이는 MstII 부위를 **없앤다** → 더 긴 단편.","Heterozygote advantage = 말라리아 저항."],
 src:"W15-1 slide 14–24"},

{id:"w15-test", ch:8, s:"유전 검사·선별", t:"유전 검사와 선별의 원리", en:"Genetic testing & screening",
 sum:"유전 검사는 염색체·DNA·RNA·단백질 등을 분석해 질환 원인 이상을 찾는 것. 선별검사는 **조기 발견**이나 **생식 결정**을 위한 것이며 100% 민감·특이할 수 없어 양성이면 확진 검사를 한다. **Sensitivity = a/(a+c)**, **specificity = d/(b+d)**, 하나를 올리면 다른 하나가 내려간다.",
 pts:[
  "**적응증**: prenatal diagnosis, heterozygote carrier detection, presymptomatic diagnosis.",
  "**선별 목표**: 조기 인식으로 개입해 질병 진행을 막거나 되돌림(신생아 선천성 대사이상 선별) 또는 정보에 근거한 생식 결정(AR 보인자 선별). 양성 → 더 정밀한 **diagnostic test**.",
  "**100%가 될 수 없는 이유**: 환자 집단과 정상 집단의 검사값 범위가 **겹치기** 때문. 예: Duchenne muscular dystrophy 보인자 여성과 정상 여성의 creatine kinase(CK) 분포.",
  "**Sensitivity** = 진짜 양성을 양성으로 잡는 비율 = a/(a+c). **Specificity** = 진짜 음성을 음성으로 맞히는 비율 = d/(b+d). Trade-off.",
  "**Heterozygote screening**: 위험군 집단 대상, 주로 prenatal diagnosis·유전상담이 가능한 **AR 질환** → 보인자에게 위험과 선택지 정보 제공.",
  "**Presymptomatic diagnosis**: 증상 전 원인 유전자 보유 확인. 이점 ① 생식 결정 ② 보인자 아님을 알면 안심 ③ 조기 진단으로 건강관리 개선."
 ],
 tbl:{cap:"2×2 표 (a, b, c, d)", h:["","질환 있음","질환 없음"], r:[["검사 양성","a (true positive)","b (false positive)"],["검사 음성","c (false negative)","d (true negative)"]]},
 trap:["Sensitivity는 **세로(질환 있음) 열**에서 a/(a+c), specificity는 d/(b+d).","Cutoff를 낮춰 sensitivity를 올리면 false positive가 늘어 specificity가 내려간다."],
 sa:[["선별검사가 100% sensitivity와 specificity를 가질 수 없는 이유를 예를 들어 설명하시오.","질환(또는 보인자) 집단과 정상 집단의 검사값 분포가 겹치기 때문이다. 예를 들어 DMD 보인자 여성의 creatine kinase는 정상 여성보다 평균이 높지만 일부는 정상 범위에 있다. Cutoff를 어디에 두든 겹치는 구간의 사람은 잘못 분류되며, cutoff를 낮춰 sensitivity를 올리면 false positive가 늘어 specificity가 떨어진다."]],
 src:"W15-1 slide 25–29"},

{id:"w15-ai", ch:8, s:"AI와 유전체학", t:"AI in Genomics: 읽기 → 이해 → 설계", en:"AI in genomics",
 sum:"GPU 연산력, transformer 알고리즘, **$100 genome** 데이터가 만나 AI–생물학 융합의 시대가 열렸다. Master plan은 **Reading(sequencing) → Understanding(AI 분석) → Designing(drug discovery)**. AI는 변이 해석, 희귀질환 진단, PRS, 약물 반응 예측, liquid biopsy, 단백질 구조 예측·설계로 확장된다.",
 flow:["Stage 1 Reading: 유전 정보를 디지털 데이터로","Stage 2 Understanding: AI가 패턴·질환 원인 해석","Stage 3 Designing: 통찰 기반 신약 설계","목표: 미래 의료의 전환"],
 pts:[
  "**생물 데이터의 3특성**: ① high-dimensionality(TB 단위) ② time-series(출생부터 사망까지 변함) ③ **irreversibility**(유전 정보는 한번 유출·훼손되면 재설정 불가).",
  "**DNA → RNA → Protein AI stack**: DNA model은 조절 효과·변이 결과 예측, RNA/cell model은 발현 상태 학습, structure model은 단백질·복합체 표현.",
  "**Variant calling**: 30억 염기 중 '오타' 찾기 — 환자와 reference 비교로 질환 변이 식별·우선순위.",
  "**Regulatory DNA는 cell-type specific**: ATAC-seq이 accessible DNA, ChIP-seq/CUT&Tag가 단백질·염색질 점유를 측정; enhancer 활성과 promoter 접촉은 세포 종류·상태마다 다름 (W10 연결).",
  "**Multi-omics 통합 ≠ 단순 이어 붙이기**: 공통 생물학은 맞추고 modality별 noise는 따로 고려. Virtual cell은 multiscale로.",
  "**AI의 역할 3가지**: ① pattern recognition ② complex relationship modeling(수천 유전자 상호작용) ③ predictive modeling(미래 질병 위험).",
  "**임상 응용**: 희귀질환 diagnostic odyssey(수년) → AI 매칭으로 수일. **Polygenic Risk Score**(수천 변이 결합해 다인자 질환 위험). 약물 대사 유전 차이로 개인 용량·부작용 최소화(precision medicine). **Liquid biopsy**: 혈중 ctDNA로 비침습 조기 암 진단·전이 예측. Wearable + 유전 데이터 digital biomarker, smart breeding.",
  "**신약 개발**: 전통 10–15년, 1조 원 이상, 낮은 성공률 → AI로 기간 단축, 초기 탐색 비용 최대 90% 절감, virtual screening.",
  "**구조**: 2024 노벨 화학상 — AlphaFold(서열 → 구조 예측), RoseTTAFold(구조 → 서열, protein design). **AlphaFold 3**는 단백질·DNA·RNA·저분자 복합체까지. De novo protein design, digital twin cell, 임상시험 patient stratification·digital control group, 항체·백신(neoantigen) 설계, autonomous lab.",
  "**Take-home**: 실험실에서 데이터센터로, 해석이 생산만큼 중요, 양보다 질(AI-ready data), 치료에서 예방으로, 발견에서 설계로."
 ],
 trap:["Irreversibility = 유전 정보는 비밀번호처럼 바꿀 수 없다는 뜻.","PRS는 단일 변이가 아니라 **수천 변이**를 결합."],
 src:"W15-2 (AI in Genomics) p.5–36"}
);

/* 단원 간 연결 */
const LINKS = [
 {a:"w9-methyl", b:"w10-mod", w:"DNMT가 만든 5mC를 MeCP가 읽고 HDAC을 불러 염색질을 응축시킨다"},
 {a:"w9-methyl", b:"w10-imprint", w:"Imprinting = 부모 기원별 메틸화 각인 (Igf2/H19)"},
 {a:"w9-chrom", b:"w10-atac", w:"Accessibility(closed → open)를 ATAC·DNase·MNase·FAIRE-seq으로 측정"},
 {a:"w9-var", b:"w10-atac", w:"95% non-coding인 GWAS 변이를 open chromatin으로 우선순위화"},
 {a:"w9-var", b:"w13-type", w:"Non-coding 변이가 enhancer·promoter·splice site를 바꿔 발현을 바꾼다"},
 {a:"w9-histone", b:"w11-mem", w:"Histone mark 유지 = DNA 변화 없는 세포 기억 (PRC2의 H3K27 메틸화)"},
 {a:"w9-def", b:"w11-mem", w:"일란성 쌍둥이의 차이 = genome + regulatory history"},
 {a:"w9-chrom", b:"w10-3d", w:"Heterochromatin: constitutive(centromere·telomere) vs facultative"},
 {a:"w9-histone", b:"w10-mod", w:"Writer·eraser의 대표 = HAT·HDAC"},
 {a:"w10-tf", b:"w11-sig", w:"Steroid receptor도 dimer로 6 bp씩 HRE를 인식 → 특이성↑"},
 {a:"w10-bind", b:"w11-sig", w:"ChIP-seq으로 STAT dimer 결합 부위 수천 개, 다수는 consensus가 없다"},
 {a:"w10-tf", b:"w11-dev", w:"조절인자 조합이 cell type을 정한다 → master regulator로 운명 전환"},
 {a:"w10-atac", b:"w11-sig", w:"TF 결합 = motif + open chromatin (ATAC peak 안 motif 분석)"},
 {a:"w10-3d", b:"w12-func", w:"H3K9me3·KRAB/KAP1 heterochromatin이 TE를 가둔다"},
 {a:"w9-methyl", b:"w12-func", w:"CpG 메틸화로 TE 전사를 억제"},
 {a:"w9-methyl", b:"w13-mutagen", w:"5mC 탈아미노 → T:G → C→T transition hotspot"},
 {a:"w9-methyl", b:"w141-novel", w:"중복된 두 copy의 CpG island 메틸화 패턴이 유사 → 서열이 epigenome을 정한다"},
 {a:"w11-dev", b:"w12-ssr", w:"λ lysogeny: attP–attB 부위 특이적 재조합으로 integration"},
 {a:"w11-vdj", b:"w12-hr", w:"V(D)J는 프로그램된 DNA 재배열, HR·SSR과 함께 '유전체를 바꾸는 재조합'"},
 {a:"w12-hr", b:"w13-repair", w:"HR의 1차 역할 = DSB 복구 (sister chromatid template, 정확)"},
 {a:"w12-hr", b:"w13-mutagen", w:"UV cyclobutyl dimer가 만든 gap을 재조합으로 메운다"},
 {a:"w12-func", b:"w13-basic", w:"Mobile element 삽입도 돌연변이 원인 (L1 → F8, hemophilia A)"},
 {a:"w12-class", b:"w141-mech", w:"Reverse transcription이 mRNA copy를 재삽입 → retrogene·processed pseudogene"},
 {a:"w12-class", b:"w142-app", w:"HIV = retrovirus: RNA → DNA → integration (RT + integrase), ERV는 그 화석"},
 {a:"w141-origin", b:"w12-te", w:"Reverse transcription은 첫 DNA genome을 만든 수단이자 지금 retroelement의 엔진"},
 {a:"w13-type", b:"w13-msi", w:"Replication slippage → repeat 길이 변화 (trinucleotide 질환, STR)"},
 {a:"w13-msi", b:"w142-human", w:"Microsatellite는 slippage로 빠르게 변해 인류 선사 marker로 쓰인다"},
 {a:"w13-msi", b:"w15-det", w:"STR 길이 = 법의학 DNA profile, gene mapping"},
 {a:"w13-type", b:"w15-mut", w:"LOF는 대부분 recessive — 예외는 haploinsufficiency·dominant negative"},
 {a:"w13-basic", b:"w15-det", w:"Polymorphism(>1%)의 형태 = SNP, STR, CNV"},
 {a:"w141-human", b:"w142-human", w:"Neandertal: mtDNA는 조상 아님, nuclear genome엔 1.5–2.1% 혼합"},
 {a:"w141-dup", b:"w15-mut", w:"Globin superfamily의 β-globin 점돌연변이 하나 → sickle cell disease"},
 {a:"w141-dup", b:"w11-dev", w:"초파리 HOM-C → vertebrate Hox 4 cluster (cluster 전체 2회 중복)"},
 {a:"w142-basic", b:"w13-type", w:"Synonymous change는 DNA에만 보여 DNA가 protein보다 계통 정보가 많다"},
 {a:"w142-recon", b:"w141-human", w:"Molecular clock을 fossil(human–orangutan 13 MYr)로 보정해 분기 시점 추정"},
 {a:"w10-atac", b:"w15-ai", w:"ATAC·ChIP·CUT&Tag readout으로 cell-type specific 조절 DNA를 AI가 학습"},
 {a:"w9-var", b:"w15-ai", w:"Variant calling·PRS: 수천 변이를 결합해 다인자 질환 위험 예측"},
 {a:"w15-inh", b:"w9-var", w:"혈압: GWAS 505 변이(W9) / >900 유전자(W15) — 작은 효과의 합인 다인자 형질"},
 {a:"w13-repair", b:"w15-test", w:"MMR 결손(MSI) 종양은 면역관문억제제 반응 예측 지표"}
];

/* 단원을 관통하는 큰 흐름 */
const PATHS = [
 {t:"DNA 메틸화의 일생", d:"한 번 붙은 methyl기가 침묵, 각인, 방어, 돌연변이, 진화까지 이어진다", steps:[["DNMT3A/B de novo","w9-methyl"],["DNMT1 유지 (hemi-methylated CG)","w9-methyl"],["MeCP → HDAC 침묵","w10-mod"],["Imprinting·X 불활성화","w10-imprint"],["TE 억제","w12-func"],["5mC → T hotspot","w13-mutagen"],["중복 copy에 패턴 보존","w141-novel"]]},
 {t:"신호에서 세포 정체성까지", d:"일시적 반응이 어떻게 영구적인 세포 기억이 되나", steps:[["Steroid·JAK-STAT 신호","w11-sig"],["TF dimer가 major groove 인식","w10-tf"],["Open chromatin에서만 결합","w10-atac"],["HAT/HDAC로 염색질 변형","w10-mod"],["Polycomb 기억","w11-mem"],["Master regulator가 운명 결정","w11-dev"]]},
 {t:"비암호 변이의 의미 찾기", d:"GWAS 신호에서 원인 조절 변이까지", steps:[["GWAS SNP","w9-var"],["LD 블록, 95% non-coding","w9-var"],["Open chromatin (ATAC)","w10-atac"],["Enhancer·promoter·splice 변이","w13-type"],["다인자 질환·PRS","w15-inh"],["AI 해석","w15-ai"]]},
 {t:"DNA 손상에서 임상까지", d:"손상 → 복구 실패 → 돌연변이 → 질환과 검사", steps:[["UV dimer·탈아미노","w13-mutagen"],["BER·NER","w13-repair"],["DSB: NHEJ vs HR","w13-repair"],["DSB model·gene conversion","w12-hr"],["MMR 결손 → MSI","w13-msi"],["유전 검사·선별","w15-test"]]},
 {t:"움직이는 DNA가 유전체를 다시 쓴다", d:"레트로 요소에서 새 유전자와 새 조절 회로까지", steps:[["Retrovirus·RT","w12-te"],["LINE-1이 Alu를 옮긴다","w12-class"],["삽입 → hemophilia A","w12-func"],["Retrogene","w141-mech"],["Segmental duplication","w141-mech"],["TE 유래 enhancer (~25%)","w12-func"]]},
 {t:"새 유전자에서 계통수까지", d:"중복으로 생긴 유전자 가족을 서열로 읽어 역사를 복원", steps:[["Gene duplication","w141-dup"],["Globin·Hox family","w141-dup"],["Whole-genome duplication","w141-mech"],["Alignment","w142-recon"],["Distance·neighbor-joining","w142-recon"],["Bootstrap·molecular clock","w142-recon"],["Out of Africa","w142-human"]]}
];
