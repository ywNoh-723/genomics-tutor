/* 유전체학 기말 튜터 · 학습 내용 (W9–W15)
   출처: 00. 강의 자료 슬라이드, Genomics_Final_Summary_v3 (통합 PDF 쪽 표기), W15 슬라이드.
   [그림 해석] = 슬라이드 그림을 보고 정리한 부분. 단원 키 1–8은 내부용, 화면에는 tag(W9 등)를 표시. */
const CH = {
  1: {tag: "W9", n: "후성유전학", en: "Epigenetics", q: "서열을 바꾸지 않고 어떻게 유전자 발현이 '기억'되는가?", src: "W9 Epigenetics (통합 p.1–39)"},
  2: {tag: "W10", n: "유전체 접근", en: "Accessing the Genome", q: "단백질은 접힌 유전체의 어디에, 어떻게 결합하고 우리는 그것을 어떻게 측정하는가?", src: "W10 Accessing the Genome (통합 p.40–78)"},
  3: {tag: "W11", n: "세포·개체 속 발현", en: "Genome Expression in Context", q: "같은 유전체로 어떻게 서로 다른 세포가 되고, 신호에 반응하고, 발생하는가?", src: "W11 Genome Expression (통합 p.79–116)"},
  4: {tag: "W12", n: "이동성 요소·재조합", en: "Mobile Elements & Recombination", q: "유전체 절반을 차지하는 움직이는 DNA와 재조합은 유전체를 어떻게 바꾸는가?", src: "W12 Mobile Genetic Elements (통합 p.117–154)"},
  5: {tag: "W13", n: "돌연변이·DNA 복구", en: "Mutations & DNA Repair", q: "손상은 언제 돌연변이가 되고, 세포는 그것을 어떻게 막는가?", src: "W13 Mutations and DNA Repair (통합 p.155–187)"},
  6: {tag: "W14-1", n: "유전체의 진화", en: "How Genomes Evolve", q: "RNA 세계에서 인간 유전체까지, 새 유전 정보는 어떻게 생겼는가?", src: "W14-1 How Genomes Evolve (통합 p.188–217)"},
  7: {tag: "W14-2", n: "분자계통학", en: "Molecular Phylogenetics", q: "서열 차이로 어떻게 계통수를 그리고 인류의 과거를 읽는가?", src: "W14-2 Molecular Phylogenetics (통합 p.218–241)"},
  8: {tag: "W15", n: "의학유전학·AI", en: "Medical Genetics & AI in Genomics", q: "변이는 어떻게 질환이 되고, 어떻게 검출·예측하는가?", src: "Genomics_Lab_Week15-1 (Medical Genetics), Week15-2 (AI in Genomics)"}
};

const SECS = [
/* ======================= W9 Epigenetics ======================= */
{id:"w9-def", ch:1, s:"후성유전학의 정의", t:"후성유전학: 서열은 그대로, 발현은 유전된다", en:"Epigenetics vs DNA mutation",
 sum:"Epigenetics = **DNA 서열 변화 없이** 일어나는, **유전 가능한(heritable)** 유전자 발현·유전체 기능의 변화. 돌연변이는 영구적·비가역, 후성유전 변형은 가역적·세포 특이적이며 발생·환경 신호에 반응한다.",
 pts:[
  "**정의의 두 조건**: ① heritable(세포분열·세대를 거쳐 전달) ② DNA sequence 불변.",
  "**1 genome, >200 epigenome**: 한 사람의 genome 하나로 200개 넘는 cell type이 각자의 epigenome을 가진다. 'Genome = catalogue, Epigenome = operation manual'.",
  "**DNA mutation**: 염기서열 자체의 변화 → permanent and irreversible.",
  "**Epigenetic modification**: 서열 위에 얹힌 화학적·구조적 표지의 변화 → **reversible, cell-type specific**, developmental·environmental signal에 반응(이 반응성은 epigenetic modification에만 해당).",
  "식이 효과가 세대를 넘어 전달될 수 있다: 'You are actually what your parents and grandparents ate'.",
  "활용: 같은 genome인 neuron과 liver cell, 일란성 쌍둥이의 표현형 차이, 암·발달장애 기전."
 ],
 tbl:{cap:"DNA mutation vs Epigenetic modification", h:["항목","DNA mutation","Epigenetic modification"], r:[["무엇이 바뀌나","염기서열 자체","서열 위의 표지(메틸화, 히스톤 변형 등)"],["가역성","Permanent, irreversible","Reversible"],["세포 특이성","모든 딸세포 동일","Cell-type specific"],["신호 반응","없음","발생·환경 신호에 반응"]]},
 trap:["'Permanent and irreversible'은 epigenetic modification의 특징이 **아니다**(mutation 쪽).","'DNA 서열 변화로 생긴 유전 가능한 변화'는 오답 보기의 단골 — 후성유전은 서열 **불변**."],
 sa:[["일란성 쌍둥이가 같은 genome인데도 다른 표현형을 보이는 이유를 epigenetics의 특징으로 설명하시오.","Epigenetic modification은 DNA 서열과 무관하게 환경·식이·스트레스 등 신호에 반응해 변하고(reversible, 신호 반응성), 세포분열을 거쳐 유지된다(heritable). 같은 genome이라도 살아온 환경이 달라 epigenome이 점차 달라지고 → 유전자 발현이 달라져 표현형 차이가 생긴다 (Phenotype = genome + regulatory history)."]],
 src:"W9 p.3, 4, 10, 13, 15"},

{id:"w9-var", ch:1, s:"질병 변이와 GWAS", t:"유전 변이와 질병: 대부분은 non-coding", en:"Genetic variation, GWAS & non-coding variants",
 sum:"GWAS로 질병 연관 SNP를 찾지만 **약 95%가 non-coding**이고 대부분은 causal SNP와 **LD 상태**일 뿐이다. 그래서 open chromatin 같은 후성유전 정보로 진짜 조절 변이를 골라야 한다.",
 flow:["Case vs control genome 비교(GWAS)","Association peak의 SNP들","대부분 LD로 묶인 표지 SNP","Open chromatin 정보로 causal regulatory variant 우선순위","기능 검증(RNA-seq → DEG → knockout)"],
 pts:[
  "Human genome에는 약 **ten million SNPs**. 예시 설계: case·control 각 0.5 million 명 비교.",
  "Blood pressure와 연관된 genetic variation **505개**(Kaiser 2012 Science).",
  "Obesity 예: RNA-seq → differentially expressed genes → gene knockout으로 기능 검증.",
  "그러나 같은 genome의 일란성 쌍둥이도 environment·nutrition에 따라 달라진다 → epigenetics가 필요한 이유.",
  "**Coding variant 약 5%, non-coding variant 약 95%** (일부는 open chromatin 안).",
  "'Association peak' 안의 여러 변이가 여러 유전자와 연관될 수 있다.",
  "**대부분의 GWAS SNP는 causal이 아니라 causal SNP와 LD(linkage disequilibrium)** 관계. 후보 SNP의 cis-regulatory function은 거의 알려져 있지 않다."
 ],
 trap:["'대부분의 GWAS SNP는 그 자체로 causal'은 틀림 → **LD 상태**.","'약 95%가 coding variant'는 거꾸로 — 95%는 **non-coding**."],
 src:"W9 p.5–10, 14–15, 23–28"},

{id:"w9-chrom", ch:1, s:"염색질과 Epigenome", t:"염색질 구조와 Epigenome의 구성 요소", en:"Chromatin structure, epigenome players & accessibility",
 sum:"DNA는 nucleosome → 30 nm fiber → 고차 구조로 접혀 있고, 이 포장 정도가 전사 기구의 접근을 결정한다. Epigenome의 두 주역은 **DNA methylation**과 **histone modification**.",
 flow:["DNA (2 nm)","11 nm beads-on-a-string (histone octamer + DNA)","30 nm fiber (linker histone)","Chromonema fiber","G1 chromatid"],
 pts:[
  "**Nucleosome** = core histone octamer + DNA. Linker histone이 30 nm fiber 형성에 관여. Short-range internucleosomal / long-range fiber-fiber interaction.",
  "**Epigenome 구성 요소**: (1) DNA methylation (2) histone modification — 'two major players' / (3) non-coding RNA (4) nucleosome positioning (5) chromatin remodeling.",
  "**Heterochromatin('silent')**: 응축, 전사 억제. 표지 H3K9me3, H3K27me3, H4K20me3.",
  "**Euchromatin('active')**: 느슨, 전사 가능. 표지 H3K4me3, H3K36me3, H3K79me3, histone acetylation.",
  "Normal(on): acetylated histone + unmethylated cytosine + open. Diseased(off): deacetylated histone + methylated cytosine + condensed (HDAC·HMTase 작용).",
  "**Chromatin accessibility**: closed → permissive → open. 변화 원인: 발생·분화, 환경 신호·스트레스 반응, 질환의 epigenetic reprogramming.",
  "Epigenetics는 배아 발생·cell fate·tissue identity에 필수, 조절 이상은 암·발달장애와 연관."
 ],
 tbl:{cap:"Heterochromatin vs Euchromatin", h:["","Heterochromatin","Euchromatin"], r:[["상태","응축, silent","느슨, active"],["Histone mark","H3K9me3, H3K27me3, H4K20me3","H3K4me3, H3K36me3, H3K79me3, acetylation"],["DNA","methylated cytosine","unmethylated cytosine"]]},
 trap:["'Epigenetic mechanism이 아닌 것은?' → missense/point mutation.","H3K4me3는 active, H3K9me3·H3K27me3는 repressive — 같은 H3라도 lysine 위치가 의미를 결정."],
 src:"W9 p.11–12, 16–22"},

{id:"w9-methyl", ch:1, s:"DNA 메틸화", t:"DNA 메틸화: 유지, 편집, 생애주기, 검출", en:"DNA methylation",
 sum:"DNMT3A/3B가 새로 메틸화(de novo)하고, 복제 뒤 **hemi-methylated CG**를 **DNMT1**이 알아보고 새 가닥을 메틸화해 패턴을 물려준다. **TET**는 5mC를 5hmC로 산화해 탈메틸화를 시작한다.",
 flow:["DNA 복제 → hemi-methylated CG","Maintenance MTase(DNMT1)가 우선 결합","새 가닥 C 메틸화","딸세포가 같은 패턴 상속"],
 pts:[
  "**CG(CpG)의 대칭성** 덕분에 주형 가닥의 메틸화 정보를 그대로 복사할 수 있다.",
  "**DNMT3A·DNMT3B**: de novo methylation. **DNMT1**: maintenance methylation.",
  "**TET1/2/3**(DNA dioxygenase): 5mC → **5hmC**(CH₂-OH)로 산화 → demethylation 경로 시작.",
  "**생애주기**: 수정 후 genome-wide methylation이 지워짐 — **paternal = active demethylation**, **maternal = passive demethylation**(복제로 희석). **Blastocyst에서 최저** → 이후 de novo(DNMT3a/3b) → 유지(DNMT1) → aging·cancer·환경으로 변화.",
  "**Enrichment 기반 검출**: MeDIP-seq(anti-5mC antibody), MBD-seq(methyl-binding domain protein) → peak로 메틸화 '영역'.",
  "**Bisulfite 기반 검출**: RRBS(restriction enzyme으로 CpG-rich 영역만), MethylC-seq(전장), Infinium array(β value).",
  "**Bisulfite 원리**: unmethylated C → U → PCR 후 **T**로 읽힘, methylated C는 **C**로 보존 → reference와 비교해 단일 염기 해상도."
 ],
 tbl:{cap:"메틸화 효소", h:["효소","역할","시기"], r:[["DNMT3A / 3B","de novo methylation","발생 초기(blastocyst 이후)"],["DNMT1","maintenance methylation","매 복제 직후 (hemi-methylated CG)"],["TET1/2/3","5mC → 5hmC 산화","demethylation 경로"]]},
 trap:["Methyl기를 DNA polymerase가 복사하는 것이 **아니다** — DNMT1이 hemi-methylated CG를 인식.","Maternal = passive, paternal = active. 헷갈리면 '아빠(정자) 게놈은 효소로 적극적으로 지운다'.","Bisulfite: unmethylated C → **T**, methylated C → C."],
 sa:[["DNMT3A/3B, DNMT1, TET1/2/3의 기능을 한 줄씩 구분하시오.","DNMT3A/3B: 메틸화되지 않은 부위에 새로 methyl기를 붙이는 de novo methyltransferase. DNMT1: 복제 후 hemi-methylated CG를 인식해 새 가닥을 메틸화하는 maintenance methyltransferase. TET1/2/3: 5mC를 5hmC로 산화하여 demethylation을 시작하는 dioxygenase."]],
 src:"W9 p.29–32"},

{id:"w9-histone", ch:1, s:"히스톤 변형·코드", t:"히스톤 변형: Writer·Reader·Eraser와 히스톤 코드", en:"Histone modification & the histone code",
 sum:"Histone tail에 acetyl·methyl·phosphate가 붙으면 ① **전하**를 바꾸고 ② **reader 단백질의 결합 자리**가 된다. Mark들의 **조합**이 전사를 조절한다는 것이 histone code hypothesis.",
 pts:[
  "**작용 방식 2가지**: ① histone의 electrostatic charge 변화(acetylation이 lysine의 + 전하를 중화 → DNA 결합 약화 → open) ② protein recognition module의 binding site.",
  "Modification 사이 **crosstalk**(active mark vs inactive mark). 같은 lysine이라도 me1/me2/me3·ac에 따라 의미가 다르다.",
  "**Writer**(붙임): methyltransferase(SET7/9, MLL, EZH2, SUV39H1), HAT.",
  "**Eraser**(제거): demethylase(LSD1/KDM1, JMJD 계열), HDAC.",
  "**Reader**(읽음): bromodomain·chromodomain 단백질[외부], MeCP(5mC reader, W10).",
  "**복제 후 히스톤 표지 유지 모델** [그림 해석]: Model A — parental histone이 양 딸 DNA로 나뉘고, mark에 붙은 epigenetic modifier가 인접 새 histone에 복사. Model B — modifier가 replication fork(PCNA/Pol)와 함께 이동하며 새 histone에 mark 부여."
 ],
 tbl:{cap:"Histone code (W9 p.36, 38)", h:["영역","Mark 조합"], r:[["Pluripotent·housekeeping promoter (High-CpG)","H3K4me3"],["Early differentiation promoter (High-CpG)","H3K4me3 + H3K27me3 (bivalent)"],["Late differentiation promoter (Low-CpG)","DNA methylation, H3K9me3"],["Active enhancer","H3K27ac + H3K4me1"],["Inactive enhancer","H3K4me1 단독"]]},
 trap:["**Bivalent**(H3K4me3 + H3K27me3) = early differentiation gene promoter.","Active vs inactive enhancer의 차이 = **H3K27ac** 유무 (H3K4me1은 둘 다).","LSD1은 eraser, EZH2·SET7/9는 writer, HDAC는 eraser."],
 sa:[["Histone modification이 chromosome function에 영향을 주는 두 가지 방식은?","① Histone의 전하(electrostatic charge)를 바꿔 DNA와의 결합 세기를 조절 (예: acetylation이 lysine 양전하를 중화 → 염색질이 느슨해짐). ② 변형된 잔기가 reader 단백질(protein recognition module)의 결합 자리가 되어 다른 단백질을 불러들임."],["Active enhancer와 inactive enhancer를 구분하는 histone mark는?","둘 다 H3K4me1을 갖지만 active enhancer에는 H3K27ac가 함께 있다. H3K4me1 단독이면 inactive(primed) enhancer."]],
 src:"W9 p.16, 33–38"},

/* ======================= W10 Accessing the Genome ======================= */
{id:"w10-3d", ch:2, s:"핵 구조·TAD·Insulator", t:"3차원 유전체: territory, TAD, looping, insulator", en:"Nuclear organization, TADs & insulators",
 sum:"Interphase 핵에서 각 염색체는 자기 **territory**를 차지하고, 염색체는 내부끼리 자주 접촉하는 **TAD**들로 나뉜다. **Insulator**가 TAD 경계를 만들어 enhancer가 옆 유전자로 새지 않게 막는다.",
 pts:[
  "**핵 내부 구조**: nucleolus(rRNA 합성·가공), Cajal body(snRNA·snoRNA), speckles(RNA splicing).",
  "**Constitutive heterochromatin**: 모든 세포에서 항상 응축 — centromere, telomere (permanent). **Facultative**: 세포·시기에 따라 응축, 영구적이지 않음(예: 비활성 X [외부]).",
  "**Chromosome territory**: FISH로 관찰. Nuclear lamina 근처에는 repressed TAD compartment. (Active gene이 territory 표면에 있나, 내부·표면 모두인가는 슬라이드의 질문 — 수업 결론 확인)",
  "**TAD**: chromosome conformation capture(Hi-C 등)로 확인. 각 chromosome은 일련의 TAD로 구성, **한 TAD 안의 gene은 비슷한 발현 패턴**. Active/repressed compartment.",
  "**DNA looping**: 수백~수천 bp 떨어진 cis-regulatory sequence의 단백질이 DNA를 휘어 promoter 단백질과 만남. DNA가 tether 역할 → 충돌 확률↑.",
  "**Insulator 기능**: ① regulatory signal 차단(enhancer blocking) ② domain 간 cross-talk 방지 ③ heterochromatin spreading 방지. Gene과 control region을 loop로 묶어 'spilling over' 방지. Cell type specific. 예: Su(Hw), Mod(mdg4)(Drosophila) → TAD 형성."
 ],
 trap:["Insulator는 histone에 acetyl기를 붙이지 **않는다**(그건 HAT).","TAD는 chromosome당 하나가 아니라 **여러 개**가 이어진 구조.","Centromere·telomere = constitutive."],
 sa:[["Insulator가 결손되면 어떤 일이 생길 수 있는지 두 가지 쓰시오.","① 인접 domain의 enhancer가 경계를 넘어 엉뚱한 유전자를 활성화(오발현)할 수 있다. ② 이웃한 heterochromatin이 퍼져 들어와(spreading) 원래 발현되어야 할 유전자가 침묵될 수 있다. (TAD 경계 붕괴)"]],
 src:"W10 p.2–10"},

{id:"w10-mod", ch:2, s:"HAT·HDAC·메틸화 침묵", t:"염색질 변형과 DNA 메틸화에 의한 침묵", en:"HAT/HDAC, nucleosome repositioning, silencing",
 sum:"**HAT**는 histone N-말단 꼬리의 lysine을 아세틸화해 유전자를 켜고 **HDAC**은 이를 제거해 끈다. CpG island가 메틸화되면 **MeCP → HDAC** 순으로 불려 와 염색질이 응축되고 유전자가 침묵한다.",
 flow:["CpG island methylation (DNMT)","MeCP(5mC reader) 결합","HDAC 동원","Histone deacetylation","Packaged chromatin → gene silencing"],
 pts:[
  "**HAT → gene activation**, **HDAC → gene repression**.",
  "Acetylation 외에도 methylation, phosphorylation, ubiquitination, citrullination이 있다. H3K4me2/me3, K9/K14 acetylation 패턴이 gene activity와 연관.",
  "**Nucleosome repositioning**: nucleosome을 옮겨 결합 부위를 nucleosome 사이로 노출 → DNA-binding protein 결합 가능. Histone modification과 다른 또 하나의 접근성 조절.",
  "Cytosine이 DNA methyltransferase에 의해 **5-methylcytosine**이 된다. Maintenance(복제 후) vs de novo(새 부위).",
  "DNA methylation과 histone deacetylation은 **연결**되어 작동한다."
 ],
 trap:["HDAC inhibitor를 처리하면 → acetylation 유지 → 억제됐던 유전자 발현 **증가** 예측.","침묵의 순서: methylation → **MeCP** → **HDAC** → 응축."],
 sa:[["CpG island methylation이 gene silencing으로 이어지는 단계를 순서대로 쓰시오.","DNMT가 CpG island의 C를 5mC로 메틸화 → 메틸화 CpG에 MeCP(methyl-CpG binding protein)가 결합 → MeCP가 HDAC을 동원 → histone이 탈아세틸화되어 염색질이 응축(packaged chromatin) → 전사 기구가 접근하지 못해 유전자 침묵."]],
 src:"W10 p.11–17"},

{id:"w10-imprint", ch:2, s:"각인·X 불활성화", t:"Genomic imprinting과 X 염색체 불활성화", en:"Genomic imprinting & X inactivation",
 sum:"**Imprinting**: 부모 기원에 따라 한 allele만 발현되고 다른 쪽은 메틸화로 침묵. **X inactivation**: 암컷 세포에서 두 X 중 하나가 초기 배아에서 **무작위**로 불활성화되고 그 선택이 **클론으로 상속**된다.",
 pts:[
  "**Igf2/H19 (chromosome 11)**: Paternal — Igf2 active, H19 imprinted(methylated). Maternal — Igf2 imprinted, H19 active.",
  "'Only one of a pair of genes is expressed while the second is silenced by methylation.'",
  "X에는 약 **1,000개** gene, Y에는 **<100개** → 암수 dosage 보정이 필요.",
  "X inactivation: 무작위 선택 → 딸세포가 그대로 상속 → 조직은 **mosaic**.",
  "**Calico cat**: X에 있는 털색 유전자의 두 allele(주황/검정) 중 어느 X가 꺼졌느냐에 따라 patch가 생김 = Lyon hypothesis의 예. 두 X가 필요하므로 대부분 암컷."
 ],
 tbl:{cap:"Igf2/H19 imprinting", h:["염색체","Igf2","H19"], r:[["Paternal (부계)","active","imprinted (methylated)"],["Maternal (모계)","imprinted","active"]]},
 trap:["Maternal chromosome: **Igf2 꺼짐, H19 켜짐**.","X inactivation은 '무작위 선택'과 '클론 상속' 두 특징을 모두 써야 calico 무늬 설명이 완성."],
 sa:[["X inactivation의 '무작위 선택'과 '클론 상속'이 calico cat의 털 무늬로 나타나는 이유는?","털색 유전자가 X에 있고, 암컷은 주황 allele X와 검정 allele X를 하나씩 가진다. 초기 배아의 각 세포가 둘 중 하나의 X를 무작위로 불활성화하고(무작위 선택), 그 세포의 자손은 같은 X를 계속 꺼 둔 채 증식한다(클론 상속). 그래서 주황 patch와 검정 patch가 덩어리로 섞인 mosaic이 된다. 수컷은 X가 하나라 보통 calico가 될 수 없다."]],
 src:"W10 p.18–20"},

{id:"w10-tf", ch:2, s:"전사조절인자의 DNA 인식", t:"서열 특이적 전사조절인자는 DNA를 어떻게 읽나", en:"Sequence-specific transcription regulators",
 sum:"전사조절인자는 **5–10 bp**의 cis-regulatory sequence를 **major groove**에서 이중나선을 열지 않고 읽는다. 약 20개의 약한 결합이 합쳐 높은 친화도를 내고, **이량체화**로 인식 서열을 늘려 특이성을 높인다.",
 pts:[
  "대부분 생물의 protein-coding gene 중 **약 10%**가 transcription regulator.",
  "접촉면에서 **약 20개의 weak interaction**(hydrogen bond, ionic bond, hydrophobic interaction) → 합치면 high affinity & specificity. 공유결합이 아니다.",
  "**Major groove recognition**: base pair의 edge가 hydrogen-bond donor/acceptor·hydrophobic patch의 고유 패턴을 보여 줌. Major groove가 **더 넓고 더 많은 molecular feature**를 노출하므로 선호.",
  "**Dimerization**: monomer는 5–10 nt의 '비슷한 서열 범위'를 인식. 6 nt면 1/4⁶ = 1/4,096 nt마다 출현(실제로는 약 1/1,000 nt마다) → dimer는 **1/4¹²** → 특이성↑. Steroid/nuclear receptor도 dimer.",
  "**Combinatorial control**: 여러 조절인자의 조합이 cell type을 지정. Liver cell에 nerve-specific 조절인자 3개를 인위 발현 → neuron-like cell로 전환."
 ],
 trap:["DNA를 '열어야만' 읽는 것이 아니다 — 닫힌 이중나선의 major groove에서 읽는다.","6 nt monomer → dimer: 1/4⁶ → **1/4¹²** (지수가 더해진다)."],
 src:"W10 p.21–24"},

{id:"w10-bind", ch:2, s:"결합 부위 검출법", t:"단백질 결합 부위 찾기: EMSA, footprinting, ChIP-seq", en:"Gel retardation, DNase I footprinting, ChIP-seq",
 sum:"**EMSA**는 결합 '여부'(느리게 이동하는 band), **DNase I footprinting**은 결합 '위치'(절단되지 않는 빈 구간), **ChIP-seq**은 특정 단백질의 **genome-wide** 결합 지도를 준다.",
 flow:["Protein–DNA cross-link","Sonication(절단)","Antibody로 원하는 DNA–protein complex 정제","Cross-link 해제·protein 제거","DNA sequencing → 결합 부위 지도"],
 pts:[
  "**Gel retardation (EMSA)**: restriction fragment ± nuclear protein. 단백질이 붙은 단편은 전기영동에서 **retarded band**. 결합 여부는 알지만 염기 수준 위치는 모름.",
  "**DNase I footprinting**: end-labeled fragment ± nuclear extract → limited DNase I digestion → protein 제거 → gel/autoradiography. 단백질이 덮은 자리는 잘리지 않아 ladder에 빈 구간 = **footprint**.",
  "**DNase-seq**: footprinting의 genome-wide 버전, 더 높은 정확도로 binding site 확인.",
  "**ChIP-seq**: TF 또는 modified histone이 genome 어디에 결합하는지. 순서는 위 흐름 참고. 예: STAT dimer 결합 부위 수천 개 발견(W11)."
 ],
 tbl:{cap:"결합 검출법 비교", h:["방법","알 수 있는 것","해상도·범위"], r:[["EMSA","특정 단편에 단백질이 결합하는가","단편 수준, 위치 모름"],["DNase I footprinting","단편 안 결합 위치","염기 수준, 국소"],["DNase-seq","genome 전체의 보호·개방 부위","genome-wide"],["ChIP-seq","특정 단백질(항체)의 결합 부위","genome-wide"]]},
 trap:["ChIP-seq 순서: **cross-link → sonicate → purify(antibody) → break cross-link → sequence**.","EMSA로 '염기 단위 위치'는 알 수 없다."],
 sa:[["DNase I footprinting에서 'footprint'가 생기는 원리는?","한쪽 끝을 표지한 DNA를 단백질과 함께 두고 DNase I로 약하게(한 분자에 평균 한 번 정도) 자르면 다양한 길이의 단편 ladder가 생긴다. 단백질이 결합한 부위는 DNase I이 접근하지 못해 잘리지 않으므로, 단백질 없는 대조군과 비교했을 때 그 구간의 band가 빠진 빈 자리(footprint)로 보인다."]],
 src:"W10 p.25–28, 38"},

{id:"w10-atac", ch:2, s:"ATAC-seq·접근성 측정", t:"염색질 접근성 측정 기술과 ATAC-seq", en:"Chromatin accessibility assays, ATAC-seq & single-cell",
 sum:"MNase-seq, DNase-seq, FAIRE-seq, ATAC-seq는 nucleosome-free(open) DNA를 표지해 sequencing한다. **ATAC-seq**는 적은 세포·비고정 시료로 **4–5시간** 만에 NDR·nucleosome·TF occupancy를 모두 보지만 **read의 20–50%가 mtDNA**라는 단점이 있다.",
 pts:[
  "**ATAC-seq peak** = accessible region. **TSS와 enhancer**에 날카롭게 농축 → regulatory hotspot 시각화.",
  "**응용**: Cancer(regulatory reprogramming), Development(lineage map), Immunology(activation/exhaustion), Neuroscience(cell-type diversity).",
  "sci-ATAC 인간 atlas: **1,323,041 nuclei, 222 cell types** (Zhang 2021). TCGA ATAC-seq: **23 cancer types, 410 tumor samples, 562,709 regulatory elements** (Corces 2018).",
  "**Single-cell epigenomics**: bulk 방법은 세포 신호를 **평균** → cell-type specific 조절 정보 손실. Single-cell은 숨은 heterogeneity를 드러냄, 대신 대규모 NGS 데이터라 고급 계산 도구 필요.",
  "TF 결합 예측: motif + open chromatin (W11) — ATAC peak 안의 motif 분석이 근거."
 ],
 tbl:{cap:"Chromatin accessibility assay 비교 (W10 p.31) — 가장 빈출 예상", h:["항목","MNase-seq","DNase-seq","ATAC-seq","FAIRE-seq"], r:[["Input","average~large","single cell~average","single cell~low","large"],["Fixed/unfixed","both","both","unfixed","fixed"],["NDR 검출","no","yes","yes","yes"],["Mono-nucleosome","yes","no","yes","no"],["TF occupancy","no","yes","yes","no"],["Clinical","hard","hard","yes","no"],["Sample→library","> 24 h","> 24 h","4–5 h","> 48 h"],["Drawback","많은 세포, titration","titration, cleavage bias","20–50% mtDNA reads","낮은 S/N, fixation"]]},
 trap:["ATAC-seq의 단점 = **mitochondrial DNA read 20–50%**. Fixation 필요한 것은 FAIRE-seq.","Mono-nucleosome을 못 보는 것: DNase-seq, FAIRE-seq.","Single-cell이 필요한 이유 = bulk의 **평균화**로 cell-type 정보 손실."],
 src:"W10 p.29–37"},

/* ======================= W11 Genome Expression in Context ======================= */
{id:"w11-id", ch:3, s:"같은 유전체, 다른 세포", t:"같은 유전체, 다른 세포 정체성", en:"Same genome, different cell identities",
 sum:"분화는 보통 **서열 변화 없이** 서로 다른 유전자 세트를 켜고 끄는 일이다. 'A cell type is defined not only by which genes it contains, but by **which genes it is able to use**.' 발현은 염색질부터 단백질 분해까지 여러 층에서 조절된다.",
 flow:["Genome","Chromatin state","Transcription factors","Transcriptome","Cell identity"],
 pts:[
  "'분화 때 gene이 선택적으로 소실되나?' → 일반적으로 **아니다** (cloning·reprogramming이 가능한 근거).",
  "공통 housekeeping 산물: chromosome 구조단백질, RNA/DNA polymerase, DNA repair enzyme, ribosomal protein/RNA, 중심 대사효소, cytoskeleton.",
  "전형적 human cell은 약 30,000 gene 중 **30–60%**를 발현.",
  "mRNA 차이는 최종 protein 차이를 **과소평가**(2D gel electrophoresis).",
  "**다층 조절**: chromatin → transcription → RNA processing → mRNA stability → translation → protein turnover. 층들이 서로 증폭(amplify)하거나 완충(buffer) → RNA-seq과 proteomics가 다를 수 있음.",
  "**Transient change**: 영양·호르몬·스트레스에 대한 가역적 반응, 신호 제거 시 baseline 복귀. **Permanent(stable) change**: 분화·발생, self-reinforcing, chromatin-based memory로 여러 분열에 걸쳐 유지.",
  "**Glucocorticoid**(starvation·격한 운동 시 분비) → tyrosine aminotransferase: **liver ↑**(아미노산에서 에너지), **fat ↓**, **skin 반응 없음** → 같은 신호, 다른 반응."
 ],
 trap:["Cell type을 정하는 것은 '가진 유전자'가 아니라 '**쓸 수 있는** 유전자'.","Human cell 발현 비율 30–60%."],
 sa:[["Transient response와 stable cell identity를 '신호 제거 후 결과'와 '유지 기전'으로 비교하시오.","Transient: 신호가 사라지면 발현이 원래 수준으로 돌아온다. 유지 기전 없이 신호가 있는 동안만 TF가 작동. Stable: 신호가 사라져도 상태가 유지된다. 자기 강화(self-reinforcing) TF 회로와 histone modification·DNA methylation·Polycomb 같은 chromatin 기반 기억이 세포분열을 거쳐 상태를 물려준다."],["Glucocorticoid가 liver, fat, skin에서 다른 반응을 일으키는 이유를 receptor·cofactor·chromatin 관점에서 설명하시오.","같은 hormone이라도 세포마다 receptor의 양, 함께 작용하는 cofactor·다른 TF의 조합, 그리고 표적 유전자(tyrosine aminotransferase) 주변 염색질의 열림 정도가 다르다. 간에서는 receptor와 활성 cofactor가 있고 표적 부위가 열려 있어 발현이 증가, 지방에서는 억제 쪽 cofactor 조합으로 감소, 피부에서는 receptor가 없거나 부위가 닫혀 있어 반응이 없다."]],
 src:"W11 p.2–10, 22–23"},

{id:"w11-sig", ch:3, s:"신호 전달 경로", t:"바깥 신호가 유전체에 닿는 길", en:"Signal transduction to the genome",
 sum:"신호분자는 ① 세포 안으로 **import**되거나(steroid) ② **cell surface receptor**에 결합한다. 표면 수용체 경로는 TF를 직접 켜는 **JAK-STAT**(단계 최소), kinase 연쇄인 **MAP kinase**, 덜 특이적인 **second messenger**로 나뉜다.",
 flow:["Steroid hormone 막 통과","세포질 receptor 결합","Receptor 핵 이동","HRE에 dimer로 결합","Transcription activator로 작용"],
 pts:[
  "단세포: nutrient, 다세포: hormone·growth factor 등이 신호.",
  "**Import 방식이 드문 이유**: hydrophobic(막 통과)과 hydrophilic(세포질) 성질을 함께 갖춘 단백질 설계가 어렵기 때문.",
  "**Steroid receptor**: 보통 cytoplasm에 → hormone 결합 후 nucleus로. **HRE**(hormone response element)는 receptor마다 **50–100개** gene upstream. Receptor는 **dimer**, 각각 **6 bp** 인식. 모든 steroid receptor는 유사한 구조.",
  "**TF의 표적 찾기**: motif + chromatin 맥락. Open chromatin이면 motif가 노출돼 결합·co-factor 동원, closed면 같은 motif라도 nucleosome에 숨어 결합 불가. 'Same motif ≠ same outcome'.",
  "**Cell surface receptor**: 막관통, 바깥쪽 결합 부위 → conformational change → signal transduction. Kinase-associated receptor는 인산기 부착으로 내부 단계를 유도.",
  "**JAK-STAT**: 신호가 TF(STAT)를 **직접** 활성화하는 가장 단순한 경로. STAT dimer 결합 서열 5′-TTN₅₋₆AA-3′. ChIP-seq으로 수천 개 결합 부위, 다수가 consensus 서열이 없음 → genome 결합이 더 복잡.",
  "**MAP kinase**: Ras 활성화(GDP → GTP 교환)로 시작, kinase가 다음 kinase를 연쇄 인산화 — 단계가 많다.",
  "**Second messenger**(예: Ca²⁺): **less specific**, 전사뿐 아니라 다양한 세포 활동을 지시."
 ],
 tbl:{cap:"신호 전달 경로 비교", h:["경로","특징","단계 수 / 특이성"], r:[["Steroid receptor (import)","막 통과, receptor가 핵으로 가서 HRE 결합","직접적 / 높음"],["JAK-STAT","STAT(TF)를 직접 활성화, TTN₅₋₆AA","가장 적음"],["MAP kinase","Ras(GDP→GTP)로 시작하는 kinase cascade","많음"],["Second messenger","Ca²⁺ 등, 전사 외 다양한 활동","less specific"]]},
 trap:["Steroid receptor는 'monomer로 12 bp'가 아니라 **dimer, 각 6 bp**.","같은 motif 두 곳 중 하나만 결합 → 결합 안 한 쪽은 **closed chromatin**."],
 src:"W11 p.11–20"},

{id:"w11-mem", ch:3, s:"Polycomb·세포 기억", t:"DNA 변화 없는 세포 기억과 Polycomb", en:"Polycomb & cell memory",
 sum:"딸세포는 같은 DNA로 부모 세포의 on/off 패턴을 기억한다. **Polycomb**은 PRE에서 heterochromatin을 만들어 homeotic gene 같은 영역의 침묵을 유지한다.",
 flow:["PRE(Polycomb response element)에 PHO 결합","PRC2 (histone methyltransferase) 동원","PRC1 (histone ubiquitination)","영역 전체 침묵 유지"],
 pts:[
  "**Polycomb group proteins**: heterochromatin 형성을 개시해 Drosophila 특정 영역(예: **homeotic genes**)의 silencing 유지.",
  "**Cell memory 기전**: histone modification, (일부 맥락) DNA methylation, TF–chromatin regulator **feedback loop**, Polycomb 등 silencing system.",
  "**일란성 쌍둥이의 차이**: environment, diet, stress, stochastic event가 조절을 점진적으로 바꿈 → **Phenotype = genome + regulatory history** (W9 쌍둥이 사례와 연결)."
 ],
 trap:["PRC2 = histone **methyltransferase**(EZH2가 H3K27me3 writer), PRC1 = histone **ubiquitination**."],
 sa:[["DNA 서열 변화 없이 세포가 발현 상태를 기억하는 메커니즘 3가지는?","① Histone modification의 유지(예: H3K27me3, 복제 후 modifier가 새 histone에 복사). ② DNA methylation 패턴의 유지(DNMT1이 hemi-methylated CG를 메틸화). ③ TF가 자기 자신 또는 chromatin regulator를 계속 켜는 feedback loop. (+ Polycomb 같은 silencing system)"]],
 src:"W11 p.21, 24, 38"},

{id:"w11-vdj", ch:3, s:"V(D)J 재배열", t:"V(D)J 재배열: 유전체를 바꿔 다양성을 만든다", en:"Immunoglobulin genome rearrangement",
 sum:"대부분의 분화와 달리 B·T 세포는 **유전체 자체를 재배열**해 면역글로불린·TCR의 다양성을 만든다. Heavy chain은 V·D·J, light chain은 V·J 조합.",
 pts:[
  "**Heavy chain**: V 51 × D 27 × J 6 = **8,262**.",
  "**Light κ**: V 40 × J 5 = **200** (D 없음). **Light λ**: V 30 × J 4 = **120**.",
  "총 조합 ≈ 8,262 × (200 + 120) ≈ **2.64 × 10⁶**.",
  "⚠ 슬라이드 표기는 '8262 × 200 × 120'이지만 2.64×10⁶은 8262 × (200+120)일 때 성립 — 시험에서는 숫자와 계산 과정을 함께 쓰는 편이 안전."
 ],
 trap:["Light chain에는 **D segment가 없다**.","κ와 λ는 한 항체에서 둘 중 하나만 쓰이므로 **더한다**(200+120)."],
 sa:[["κ와 λ light chain 조합 수를 구하고, heavy chain과 결합한 총 항체 조합 수를 계산하시오.","κ = 40 × 5 = 200, λ = 30 × 4 = 120 → light chain 320가지. Heavy = 51 × 27 × 6 = 8,262. 총 = 8,262 × 320 ≈ 2.64 × 10⁶."]],
 src:"W11 p.25–26"},

{id:"w11-dev", ch:3, s:"발생 모델·Master regulator", t:"발생과 유전체: λ, Bacillus, 초파리, master regulator", en:"Developmental genome activity",
 sum:"발생은 올바른 순서·세포·시기에 유전자가 켜지는 과정이다. λ 파지는 lysis/lysogeny를, Bacillus는 **σ factor 교체**로 포자 프로그램을, 초파리는 **Bicoid gradient → gap → homeotic** 계층으로 체절을 정한다. **Master regulator**는 혼자서 세포 운명을 바꾼다.",
 flow:["Maternal-effect (Bicoid gradient)","Gap genes","Pair-rule / segment polarity","Homeotic selector genes (HOM-C)","Segment identity"],
 pts:[
  "인간 성체: **10¹³ cells, 약 400 specialized types**, 모두 서로 조율.",
  "**λ phage switch**: E. coli RNA polymerase가 immediate-early gene **N**과 **cro**를 전사. N = anti-terminator(nutL·nutR 결합해 전사 지속). Lysogeny 시 site-specific recombination으로 integration(W12).",
  "**Bacillus sporulation**: 불리한 환경 → endospore(화학물질 저항, 수십~수백 년 생존). Mother cell과 prespore가 다르지만 조율된 경로. SpoOA **phosphorelay**: 신호 → kinase(A, B) → OF → OB → **OA-P** → σᴱ, σᶠ gene 활성 → 특수 **σ subunit이 RNA polymerase의 promoter specificity를 바꿈**.",
  "**Drosophila**: Bicoid mRNA가 난자 anterior에 → Bicoid protein 농도 gradient. Syncytial embryo: 1.25 h 128 nuclei → 2 h 1,500 → 2.5 h cellular blastoderm 5,000 cells.",
  "Gap genes: Huckebein, Tailless, Orthodenticle, Empty spiracles, Buttonhead, Giant, Krüppel, Knirps.",
  "**Homeotic selector genes(HOM-C)**가 segment **identity** 결정; vertebrate **HoxA–D**로 보존(mouse 신경계).",
  "**Master transcription regulator**: 새 gene 활성 + 기존 gene 억제 + chromatin 재구성. **Eyeless**를 다리 precursor에 발현 → 다리에 눈. 조합 조작으로 분화 경로 변경·pluripotent 재프로그래밍. 한 cell type 지정에 수천 개 gene 변화."
 ],
 trap:["Segment '정체성' = **homeotic selector**, 위치 정보 시작 = maternal-effect(Bicoid).","Bacillus의 프로그램 전환 수단 = **σ factor**(메틸화·아세틸화 아님).","Master regulator는 DNA 서열을 재배열하지 **않는다**."],
 src:"W11 p.27–37"},
];
