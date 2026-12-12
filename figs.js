/* 단원별 강의안 그림: 교과서 그림(tb: 1, tb/에 있음, 공개)과 논문·웹 그림(figs/, 로컬 전용). AI 생성으로 보이는 슬라이드는 뺐다. */
const FIGS = {
"w9-def": [
{
"f": "figs/w9-def-1.jpg",
"cap": "후성유전 변형이 염색체·뉴클레오솜 포장 위에 얹혀 유전체 구조를 바꾼다",
"src": "W9 p.3",
"w": 1200,
"h": 525
},
{
"f": "figs/w9-def-2.jpg",
"cap": "유전체는 1개, epigenome은 200개 이상: 같은 서열이 세포 유형마다 다르게 읽힌다",
"src": "W9 p.10",
"w": 1200,
"h": 593
}
],
"w9-var": [
{
"f": "figs/w9-var-1.jpg",
"cap": "효과 크기와 변이 빈도: 멘델 질환(드물고 강함) vs GWAS 일반 질환(흔하고 약함)",
"src": "W9 p.8",
"w": 1200,
"h": 664
},
{
"f": "figs/w9-var-2.jpg",
"cap": "변이의 95%는 non-coding이고, 그중 open chromatin에 있는 것이 기능 후보",
"src": "W9 p.26",
"w": 1200,
"h": 447
},
{
"f": "figs/w9-var-3.jpg",
"cap": "Lead SNP 주변 LD 블록: 조직별 enhancer 표지와 겹치는 SNP가 원인 후보",
"src": "W9 p.27",
"w": 1174,
"h": 886
}
],
"w9-chrom": [
{
"f": "figs/w9-chrom-1.jpg",
"cap": "DNA → beads-on-a-string(11 nm) → 30 nm fiber → 염색체로 이어지는 포장 단계",
"src": "W9 p.11",
"w": 1200,
"h": 722
},
{
"f": "figs/w9-chrom-2.jpg",
"cap": "Epigenome의 구성: DNA 메틸화, 히스톤 변형, ncRNA, 뉴클레오솜 위치, 리모델링",
"src": "W9 p.12",
"w": 1200,
"h": 746
},
{
"f": "figs/w9-chrom-3.jpg",
"cap": "Closed → permissive → open chromatin으로 갈수록 TF가 결합하고 전사가 켜진다",
"src": "W9 p.18",
"w": 1200,
"h": 465
}
],
"w9-methyl": [
{
"f": "tb/w9-methyl-1.jpg",
"cap": "유지 메틸화: 복제 후 hemi-methylated CG를 maintenance methylase가 알아보고 채운다",
"src": "W9 p.29",
"w": 1200,
"h": 727,
"tb": 1,
"book": "Alberts et al., Molecular Biology of the Cell 6e (Garland Science 2015)"
},
{
"f": "figs/w9-methyl-2.jpg",
"cap": "DNMT3A/3B(de novo)·DNMT1(유지)이 메틸을 붙이고, TET1–3이 5hmC로 산화해 지운다",
"src": "W9 p.30",
"w": 1200,
"h": 649
},
{
"f": "figs/w9-methyl-3.jpg",
"cap": "생애주기의 메틸화: 수정 후 탈메틸화 → 착상 무렵 de novo 메틸화 → 유지",
"src": "W9 p.31",
"w": 1200,
"h": 645
},
{
"f": "figs/w9-methyl-4.jpg",
"cap": "전장 메틸화 측정법 비교: MeDIP-seq, MBD-seq, RRBS, MethylC-seq, Infinium array",
"src": "W9 p.32",
"w": 1072,
"h": 904
}
],
"w9-histone": [
{
"f": "figs/w9-histone-1.jpg",
"cap": "히스톤 꼬리 변형 종류(Ac, Me, Ub, SUMO, P)와 염색체 기능에 미치는 두 가지 방식",
"src": "W9 p.16",
"w": 953,
"h": 534
},
{
"f": "figs/w9-histone-2.jpg",
"cap": "Writer(붙이기)·Eraser(지우기)·Reader(읽기: bromodomain, chromodomain 등)",
"src": "W9 p.34",
"w": 914,
"h": 652
},
{
"f": "figs/w9-histone-3.jpg",
"cap": "활성 영역(STAT1/4)과 비활성 영역(MYO1B)의 히스톤 표지 ChIP-seq 트랙 비교",
"src": "W9 p.38",
"w": 1200,
"h": 759
}
],
"w10-3d": [
{
"f": "figs/w10-3d-1.jpg",
"cap": "염색체 territory와 TAD: TAD 안에서 조절 요소와 유전자가 상호작용한다",
"src": "W10 p.2",
"w": 1200,
"h": 614
},
{
"f": "tb/w10-3d-2.jpg",
"cap": "Chromosome conformation capture: 포름알데히드 교차결합 → 절단 → 결찰 → 분석",
"src": "W10 p.6",
"w": 1200,
"h": 693,
"tb": 1,
"book": "Brown, Genomes 4 (Garland Science 2018)"
},
{
"f": "tb/w10-3d-3.jpg",
"cap": "Insulator: 이질염색질 확산을 막고, 루프로 유전자와 조절 부위를 묶어 둔다",
"src": "W10 p.10",
"w": 1200,
"h": 789,
"tb": 1,
"book": "Alberts et al., Molecular Biology of the Cell 6e (Garland Science 2015)"
}
],
"w10-mod": [
{
"f": "tb/w10-mod-1.jpg",
"cap": "뉴클레오솜 리모델링: remodeling·sliding·transfer로 DNA 결합 단백질이 접근한다",
"src": "W10 p.15",
"w": 1200,
"h": 906,
"tb": 1,
"book": "Brown, Genomes 4 (Garland Science 2018)"
},
{
"f": "tb/w10-mod-2.jpg",
"cap": "시토신 → 5-메틸시토신, 그리고 복제 후 유지 메틸화와 de novo 메틸화",
"src": "W10 p.16",
"w": 1085,
"h": 1007,
"tb": 1,
"book": "Brown, Genomes 4 (Garland Science 2018)"
},
{
"f": "tb/w10-mod-3.jpg",
"cap": "CpG island 메틸화 → MeCP가 HDAC를 불러와 → 염색질이 포장되어 침묵",
"src": "W10 p.17",
"w": 777,
"h": 947,
"tb": 1,
"book": "Brown, Genomes 4 (Garland Science 2018)"
}
],
"w10-imprint": [
{
"f": "tb/w10-imprint-1.jpg",
"cap": "Igf2/H19 각인: 부계·모계 염색체 11에서 서로 다른 유전자가 메틸화로 꺼진다",
"src": "W10 p.18",
"w": 629,
"h": 751,
"tb": 1,
"book": "Brown, Genomes 4 (Garland Science 2018)"
},
{
"f": "tb/w10-imprint-2.jpg",
"cap": "X 불활성화: 초기 배아에서 무작위로 한 X가 응축되고 그 선택이 딸세포로 유전",
"src": "W10 p.19",
"w": 999,
"h": 956,
"tb": 1
},
{
"f": "tb/w10-imprint-3.jpg",
"cap": "삼색 고양이: X 불활성화가 무작위로 일어나 털색이 조각무늬로 나타난다",
"src": "W10 p.20",
"w": 1200,
"h": 640,
"tb": 1
}
],
"w10-tf": [
{
"f": "tb/w10-tf-1.jpg",
"cap": "염기쌍 가장자리의 수소결합 공여·수용 패턴: major groove에서 서열을 읽는다",
"src": "W10 p.22",
"w": 1200,
"h": 711,
"tb": 1,
"book": "Alberts et al., Molecular Biology of the Cell 6e (Garland Science 2015)"
},
{
"f": "tb/w10-tf-2.jpg",
"cap": "Motif 로고와 이량체 결합: 이량체가 되면 특이성이 1/4^6 → 1/4^12로 높아진다",
"src": "W10 p.23",
"w": 1200,
"h": 538,
"tb": 1,
"book": "Alberts et al., Molecular Biology of the Cell 6e (Garland Science 2015)"
}
],
"w10-bind": [
{
"f": "tb/w10-bind-1.jpg",
"cap": "EMSA(gel retardation): 단백질이 붙은 DNA 조각은 젤에서 늦게 이동한다",
"src": "W10 p.26",
"w": 847,
"h": 889,
"tb": 1,
"book": "Brown, Genomes 4 (Garland Science 2018)"
},
{
"f": "tb/w10-bind-2.jpg",
"cap": "DNase I footprinting: 단백질이 덮은 부분만 잘리지 않아 빈 자리(footprint)가 생긴다",
"src": "W10 p.27",
"w": 941,
"h": 938,
"tb": 1,
"book": "Brown, Genomes 4 (Garland Science 2018)"
},
{
"f": "tb/w10-bind-3.jpg",
"cap": "ChIP-seq: 교차결합 → 초음파 절단 → 항체로 단백질–DNA 복합체 정제 → 서열 분석",
"src": "W10 p.38",
"w": 1061,
"h": 987,
"tb": 1,
"book": "Brown, Genomes 4 (Garland Science 2018)"
}
],
"w10-atac": [
{
"f": "figs/w10-atac-1.jpg",
"cap": "MNase-seq, DNase-seq, FAIRE-seq, NOMe-seq, ATAC-seq의 실험 흐름 비교",
"src": "W10 p.30",
"w": 1188,
"h": 824
},
{
"f": "figs/w10-atac-2.jpg",
"cap": "ATAC-seq 피크는 TSS와 enhancer 같은 열린 조절 부위에 날카롭게 모인다",
"src": "W10 p.32",
"w": 1118,
"h": 434
},
{
"f": "figs/w10-atac-3.jpg",
"cap": "Bulk는 세포 평균, single-cell ATAC은 세포 유형별 이질성을 드러낸다",
"src": "W10 p.37",
"w": 1200,
"h": 480
}
],
"w11-id": [
{
"f": "tb/w11-id-2.jpg",
"cap": "핵 이식 실험(개구리·소 복제): 분화해도 유전체 정보는 사라지지 않는다",
"src": "W11 p.4",
"w": 1200,
"h": 763,
"tb": 1
}
],
"w11-sig": [
{
"f": "tb/w11-sig-1.jpg",
"cap": "직접 활성화(세포 안으로 들어오는 신호) vs 간접 활성화(표면 수용체 → 신호 전달)",
"src": "W11 p.11",
"w": 725,
"h": 788,
"tb": 1,
"book": "Brown, Genomes 4 (Garland Science 2018)"
},
{
"f": "tb/w11-sig-2.jpg",
"cap": "스테로이드 수용체별 response element: 6 bp 반복 서열과 간격으로 구별된다",
"src": "W11 p.14",
"w": 743,
"h": 925,
"tb": 1,
"book": "Brown, Genomes 4 (Garland Science 2018)"
},
{
"f": "tb/w11-sig-3.jpg",
"cap": "JAK–STAT: 사이토카인 결합 → JAK 인산화 → STAT 이량체가 핵으로 이동",
"src": "W11 p.17",
"w": 422,
"h": 968,
"tb": 1
},
{
"f": "tb/w11-sig-4.jpg",
"cap": "Ras의 GDP/GTP 순환과 MAP kinase 경로의 시작",
"src": "W11 p.18",
"w": 1200,
"h": 843,
"tb": 1,
"book": "Brown, Genomes 4 (Garland Science 2018)"
}
],
"w11-mem": [
{
"f": "tb/w11-mem-1.jpg",
"cap": "Polycomb: PRE에 PRC2가 붙어 히스톤을 메틸화하고 PRC1이 이어받아 침묵을 유지",
"src": "W11 p.21",
"w": 1200,
"h": 517,
"tb": 1,
"book": "Brown, Genomes 4 (Garland Science 2018)"
}
],
"w11-vdj": [
{
"f": "tb/w11-vdj-1.jpg",
"cap": "중쇄 V(51) × D(27) × J(6) 등 분절 조합으로 항체 다양성이 만들어진다",
"src": "W11 p.26",
"w": 982,
"h": 942,
"tb": 1,
"book": "Brown, Genomes 4 (Garland Science 2018)"
}
],
"w11-dev": [
{
"f": "tb/w11-dev-1.jpg",
"cap": "λ 파지의 lytic vs lysogenic 선택: N 항종결 단백질과 cro/cI 스위치",
"src": "W11 p.28",
"w": 1200,
"h": 646,
"tb": 1,
"book": "Brown, Genomes 4 (Garland Science 2018)"
},
{
"f": "tb/w11-dev-2.jpg",
"cap": "Bacillus 포자 형성: σ 인자 교체로 모세포와 전포자가 서로 다른 유전자를 켠다",
"src": "W11 p.30",
"w": 1200,
"h": 599,
"tb": 1,
"book": "Brown, Genomes 4 (Garland Science 2018)"
},
{
"f": "tb/w11-dev-3.jpg",
"cap": "초파리 bicoid mRNA 농도 기울기가 전후축 위치 정보를 준다",
"src": "W11 p.31",
"w": 1200,
"h": 891,
"tb": 1,
"book": "Brown, Genomes 4 (Garland Science 2018)"
},
{
"f": "tb/w11-dev-4.jpg",
"cap": "Hox 유전자: 초파리 HOM-C와 척추동물 HoxA–D가 같은 순서로 몸 마디를 정한다",
"src": "W11 p.33",
"w": 1200,
"h": 762,
"tb": 1,
"book": "Brown, Genomes 4 (Garland Science 2018)"
},
{
"f": "tb/w11-dev-5.jpg",
"cap": "Oct4·Sox2·Klf4 도입으로 섬유아세포를 iPS 세포로 되돌린다(master regulator)",
"src": "W11 p.36",
"w": 1200,
"h": 497,
"tb": 1,
"book": "Alberts et al., Molecular Biology of the Cell 6e (Garland Science 2015)"
}
],
"w12-te": [
{
"f": "figs/w12-te-1.jpg",
"cap": "포유류 유전체 TE 구성: LINE, SINE, LTR/ERV, DNA transposon 비율",
"src": "W12 p.3",
"w": 1200,
"h": 766
},
{
"f": "tb/w12-te-2.jpg",
"cap": "레트로바이러스가 역전사 후 숙주 염색체에 통합되는 과정",
"src": "W12 p.6",
"w": 1200,
"h": 652,
"tb": 1,
"book": "Brown, Genomes 4 (Garland Science 2018)"
},
{
"f": "tb/w12-te-3.jpg",
"cap": "Conservative(잘라 붙이기) vs replicative(복사 붙이기) 전이",
"src": "W12 p.8",
"w": 1200,
"h": 298,
"tb": 1,
"book": "Brown, Genomes 4 (Garland Science 2018)"
}
],
"w12-class": [
{
"f": "figs/w12-class-1.jpg",
"cap": "Class I(copy-paste, RNA 중간체) vs Class II(cut-paste) 전이 방식",
"src": "W12 p.9",
"w": 824,
"h": 812
},
{
"f": "tb/w12-class-2.jpg",
"cap": "LTR 레트로요소: 바이러스, Ty1/copia, Ty3/gypsy의 구조와 solo LTR 형성",
"src": "W12 p.13",
"w": 1200,
"h": 592,
"tb": 1,
"book": "Brown, Genomes 4 (Garland Science 2018)"
},
{
"f": "tb/w12-class-3.jpg",
"cap": "LINE(~6 kb, gag/pol 보유)과 SINE(~0.3 kb, 유전자 없음)의 구조",
"src": "W12 p.15",
"w": 831,
"h": 628,
"tb": 1,
"book": "Brown, Genomes 4 (Garland Science 2018)"
}
],
"w12-dnatp": [
{
"f": "tb/w12-dnatp-1.jpg",
"cap": "Ac(자율)와 Ds(비자율, 전이효소 결실): Ds는 Ac의 전이효소를 빌려 움직인다",
"src": "W12 p.22",
"w": 1200,
"h": 662,
"tb": 1,
"book": "Brown, Genomes 4 (Garland Science 2018)"
},
{
"f": "tb/w12-dnatp-2.jpg",
"cap": "옥수수 알갱이 반점: 체세포에서 Ds가 C 유전자를 빠져나가 색이 돌아온다",
"src": "W12 p.23",
"w": 1200,
"h": 724,
"tb": 1,
"book": "Brown, Genomes 4 (Garland Science 2018)"
},
{
"f": "tb/w12-dnatp-3.jpg",
"cap": "초파리 P element와 hybrid dysgenesis: P 수컷 × M 암컷에서만 불임",
"src": "W12 p.24",
"w": 1200,
"h": 796,
"tb": 1,
"book": "Brown, Genomes 4 (Garland Science 2018)"
}
],
"w12-func": [
{
"f": "figs/w12-func-2.jpg",
"cap": "CpG island는 비메틸화, TE와 유전자 몸체는 메틸화되어 TE가 억제된다",
"src": "W12 p.25",
"w": 1200,
"h": 318
}
],
"w12-hr": [
{
"f": "tb/w12-hr-1.jpg",
"cap": "Holliday 모델: 가닥 교환 → branch migration → 두 방향의 절단과 다른 결과",
"src": "W12 p.32",
"w": 1200,
"h": 932,
"tb": 1
},
{
"f": "tb/w12-hr-2.jpg",
"cap": "Gene conversion: 정상이면 2:2인 분리비가 3:1로 나타난다",
"src": "W12 p.33",
"w": 383,
"h": 1011,
"tb": 1,
"book": "Brown, Genomes 4 (Garland Science 2018)"
},
{
"f": "tb/w12-hr-3.jpg",
"cap": "Double-strand break 모델: 끝 절제 → 가닥 침입 → 이중 Holliday junction",
"src": "W12 p.34",
"w": 1084,
"h": 995,
"tb": 1,
"book": "Brown, Genomes 4 (Garland Science 2018)"
}
],
"w12-ssr": [
{
"f": "tb/w12-ssr-1.jpg",
"cap": "λ 파지의 attP × 대장균 attB 부위 특이적 재조합(짧은 공통 서열)",
"src": "W12 p.37",
"w": 1200,
"h": 236,
"tb": 1,
"book": "Brown, Genomes 4 (Garland Science 2018)"
},
{
"f": "tb/w12-ssr-2.jpg",
"cap": "Cre/loxP: 조직 특이 프로모터로 Cre를 켜 특정 조직에서만 유전자를 제거",
"src": "W12 p.38",
"w": 1200,
"h": 648,
"tb": 1,
"book": "Brown, Genomes 4 (Garland Science 2018)"
}
],
"w13-basic": [
{
"f": "figs/w13-basic-3.jpg",
"cap": "발생 중 체세포 돌연변이가 조직마다 다른 패치워크를 만든다",
"src": "W13 p.33",
"w": 1200,
"h": 824
}
],
"w13-rep": [
{
"f": "tb/w13-rep-1.jpg",
"cap": "복제 오류: 딸 분자의 mismatch가 다음 복제에서 돌연변이로 고정된다",
"src": "W13 p.7",
"w": 925,
"h": 750,
"tb": 1
},
{
"f": "tb/w13-rep-2.jpg",
"cap": "호변이성(tautomer) 이동: 엔올·이미노형이 잘못된 짝을 만든다",
"src": "W13 p.10",
"w": 1200,
"h": 823,
"tb": 1,
"book": "Brown, Genomes 4 (Garland Science 2018)"
}
],
"w13-type": [
{
"f": "tb/w13-type-1.jpg",
"cap": "점돌연변이의 효과: synonymous, nonsynonymous, nonsense, readthrough",
"src": "W13 p.11",
"w": 1200,
"h": 715,
"tb": 1
},
{
"f": "tb/w13-type-2.jpg",
"cap": "Indel: 3 nt 결실은 아미노산 하나만, 1 nt 결실은 frameshift",
"src": "W13 p.12",
"w": 1200,
"h": 605,
"tb": 1,
"book": "Brown, Genomes 4 (Garland Science 2018)"
},
{
"f": "tb/w13-type-3.jpg",
"cap": "조절 부위·코어 프로모터 결실과 loss-of-function이 대개 열성인 이유",
"src": "W13 p.21",
"w": 1200,
"h": 734,
"tb": 1
}
],
"w13-mutagen": [
{
"f": "tb/w13-mutagen-1.jpg",
"cap": "5-브로모우라실: 엔올형에서 G와 짝지어 A·T → G·C 전이를 일으킨다",
"src": "W13 p.16",
"w": 1200,
"h": 842,
"tb": 1,
"book": "Brown, Genomes 4 (Garland Science 2018)"
},
{
"f": "tb/w13-mutagen-3.jpg",
"cap": "UV가 만드는 cyclobutyl 이량체와 (6-4) 광산물",
"src": "W13 p.19",
"w": 1200,
"h": 775,
"tb": 1,
"book": "Brown, Genomes 4 (Garland Science 2018)"
}
],
"w13-repair": [
{
"f": "tb/w13-repair-1.jpg",
"cap": "복구 경로 개요: direct, excision, mismatch, break repair",
"src": "W13 p.22",
"w": 1200,
"h": 1000,
"tb": 1,
"book": "Brown, Genomes 4 (Garland Science 2018)"
},
{
"f": "tb/w13-repair-2.jpg",
"cap": "BER: glycosylase가 염기 제거 → AP 부위 절단 → short/long patch로 메움",
"src": "W13 p.25",
"w": 1200,
"h": 866,
"tb": 1
},
{
"f": "tb/w13-repair-3.jpg",
"cap": "대장균 NER: UvrAB가 뒤틀림 인식 → UvrC가 양쪽 절단 → 12 nt 제거",
"src": "W13 p.26",
"w": 1200,
"h": 972,
"tb": 1
},
{
"f": "tb/w13-repair-4.jpg",
"cap": "NHEJ: Ku 결합 → DNA-PKcs → XRCC4·ligase IV로 끝을 직접 잇는다",
"src": "W13 p.28",
"w": 1200,
"h": 871,
"tb": 1,
"book": "Brown, Genomes 4 (Garland Science 2018)"
}
],
"w13-msi": [
{
"f": "figs/w13-msi-1.jpg",
"cap": "MMR 결손이면 polymerase slippage 오류가 남아 microsatellite 길이가 변한다(MSI)",
"src": "W13 p.31",
"w": 1200,
"h": 373
}
],
"w141-origin": [
{
"f": "tb/w141-origin-1.jpg",
"cap": "Miller–Urey 실험: 초기 대기 조건에서 아미노산이 생성된다",
"src": "W14-1 p.4",
"w": 1083,
"h": 913,
"tb": 1,
"book": "Brown, Genomes 4 (Garland Science 2018)"
},
{
"f": "tb/w141-origin-2.jpg",
"cap": "RNA 세계: 자기 복제하는 RNA와 상보적 복사",
"src": "W14-1 p.5",
"w": 478,
"h": 956,
"tb": 1,
"book": "Brown, Genomes 4 (Garland Science 2018)"
},
{
"f": "tb/w141-origin-3.jpg",
"cap": "첫 코딩 RNA의 두 가설: 코딩 기능을 함께 가진 ribozyme vs 코딩 분자를 만드는 ribozyme",
"src": "W14-1 p.7",
"w": 1200,
"h": 571,
"tb": 1,
"book": "Brown, Genomes 4 (Garland Science 2018)"
}
],
"w141-dup": [
{
"f": "tb/w141-dup-1.jpg",
"cap": "중복 유전자의 운명: 둘 다 유지, 하나는 퇴화(위유전자), 하나는 새 기능",
"src": "W14-1 p.11",
"w": 1200,
"h": 554,
"tb": 1,
"book": "Brown, Genomes 4 (Garland Science 2018)"
},
{
"f": "tb/w141-dup-2.jpg",
"cap": "인간 글로빈 슈퍼패밀리: 중복 시점이 계통수로 추정된다",
"src": "W14-1 p.12",
"w": 1200,
"h": 786,
"tb": 1,
"book": "Brown, Genomes 4 (Garland Science 2018)"
},
{
"f": "tb/w141-dup-3.jpg",
"cap": "Hox 클러스터 진화: 척추동물 계통에서 클러스터 전체가 두 번 중복",
"src": "W14-1 p.14",
"w": 365,
"h": 1064,
"tb": 1,
"book": "Brown, Genomes 4 (Garland Science 2018)"
}
],
"w141-mech": [
{
"f": "tb/w141-mech-1.jpg",
"cap": "중복 기전: 부등 교차, 자매 염색분체 부등 교환, 복제 중 오류",
"src": "W14-1 p.15",
"w": 1200,
"h": 446,
"tb": 1,
"book": "Brown, Genomes 4 (Garland Science 2018)"
},
{
"f": "tb/w141-mech-2.jpg",
"cap": "Retrogene: mRNA가 역전사·재삽입되면 대개 프로모터 없는 위유전자, 드물게 기능 유지",
"src": "W14-1 p.16",
"w": 1200,
"h": 694,
"tb": 1,
"book": "Brown, Genomes 4 (Garland Science 2018)"
},
{
"f": "tb/w141-mech-3.jpg",
"cap": "척추동물 계통의 전체 유전체 중복 시점(빨간 점)",
"src": "W14-1 p.18",
"w": 1200,
"h": 653,
"tb": 1,
"book": "Brown, Genomes 4 (Garland Science 2018)"
}
],
"w141-novel": [
{
"f": "tb/w141-novel-1.jpg",
"cap": "도메인 중복과 도메인 셔플링으로 새 단백질이 만들어진다",
"src": "W14-1 p.22",
"w": 993,
"h": 795,
"tb": 1,
"book": "Brown, Genomes 4 (Garland Science 2018)"
},
{
"f": "tb/w141-novel-2.jpg",
"cap": "tPA: fibronectin, 플라스미노겐, EGF에서 가져온 모듈의 조합",
"src": "W14-1 p.24",
"w": 1139,
"h": 689,
"tb": 1,
"book": "Brown, Genomes 4 (Garland Science 2018)"
},
{
"f": "tb/w141-novel-3.jpg",
"cap": "엑손 이론: 짧은 유전자들이 모여 불연속 유전자가 되었다는 가설",
"src": "W14-1 p.25",
"w": 1200,
"h": 743,
"tb": 1,
"book": "Brown, Genomes 4 (Garland Science 2018)"
}
],
"w141-human": [
{
"f": "tb/w141-human-1.jpg",
"cap": "인간 2번 염색체는 침팬지의 두 염색체가 융합된 것",
"src": "W14-1 p.28",
"w": 1200,
"h": 328,
"tb": 1,
"book": "Brown, Genomes 4 (Garland Science 2018)"
},
{
"f": "figs/w141-human-2.jpg",
"cap": "현생인류·네안데르탈·데니소바 사이의 유전자 흐름(비율)",
"src": "W14-1 p.29",
"w": 689,
"h": 609
}
],
"w142-basic": [
{
"f": "tb/w142-basic-1.jpg",
"cap": "수렴 진화와 조상 형질 vs 파생 형질: 형태 형질이 계통을 속이는 경우",
"src": "W14-2 p.4",
"w": 1200,
"h": 718,
"tb": 1
},
{
"f": "tb/w142-basic-2.jpg",
"cap": "DNA는 단백질보다 계통 정보가 많다(동의 치환도 보인다)",
"src": "W14-2 p.5",
"w": 843,
"h": 460,
"tb": 1
}
],
"w142-tree": [
{
"f": "tb/w142-tree-1.jpg",
"cap": "Unrooted tree vs rooted tree: 내부 노드, 외부 노드, 가지",
"src": "W14-2 p.6",
"w": 1200,
"h": 840,
"tb": 1
},
{
"f": "tb/w142-tree-2.jpg",
"cap": "Monophyletic(clade), paraphyletic, polyphyletic 묶음 구분",
"src": "W14-2 p.8",
"w": 1200,
"h": 804,
"tb": 1,
"book": "Brown, Genomes 3 (Garland Science 2007)"
},
{
"f": "tb/w142-tree-3.jpg",
"cap": "Gene tree ≠ species tree: 돌연변이가 종 분화보다 먼저 일어날 수 있다",
"src": "W14-2 p.9",
"w": 1200,
"h": 639,
"tb": 1
}
],
"w142-recon": [
{
"f": "tb/w142-recon-1.jpg",
"cap": "정렬: 점 행렬(dot plot)에서 점돌연변이와 indel 위치가 보인다",
"src": "W14-2 p.11",
"w": 1200,
"h": 576,
"tb": 1
},
{
"f": "tb/w142-recon-2.jpg",
"cap": "다중 정렬 → 서열 차이로 거리 행렬 계산",
"src": "W14-2 p.12",
"w": 1200,
"h": 438,
"tb": 1
},
{
"f": "tb/w142-recon-3.jpg",
"cap": "Neighbor-joining: 별 모양에서 시작해 가장 가까운 두 서열을 반복해 묶는다",
"src": "W14-2 p.13",
"w": 1200,
"h": 490,
"tb": 1
},
{
"f": "tb/w142-recon-4.jpg",
"cap": "Bootstrap: 열을 무작위 재추출한 새 정렬로 같은 가지가 재현되는지 본다",
"src": "W14-2 p.14",
"w": 894,
"h": 677,
"tb": 1
},
{
"f": "tb/w142-recon-5.jpg",
"cap": "분자시계: 화석으로 보정한 치환 속도로 분기 시점을 추정",
"src": "W14-2 p.15",
"w": 712,
"h": 722,
"tb": 1
}
],
"w142-app": [
{
"f": "tb/w142-app-1.jpg",
"cap": "미토콘드리아·DNA 혼성화·결합 데이터로 본 인간–침팬지–고릴라 관계",
"src": "W14-2 p.16",
"w": 1018,
"h": 619,
"tb": 1
},
{
"f": "tb/w142-app-2.jpg",
"cap": "HIV/SIV 계통수: HIV-1은 침팬지 SIV, HIV-2는 sooty mangabey에서 유래",
"src": "W14-2 p.17",
"w": 592,
"h": 564,
"tb": 1
}
],
"w142-human": [
{
"f": "tb/w142-human-1.jpg",
"cap": "다지역 진화 가설: 각 대륙의 Homo erectus가 따로 현생인류로",
"src": "W14-2 p.20",
"w": 703,
"h": 670,
"tb": 1
},
{
"f": "tb/w142-human-2.jpg",
"cap": "Out of Africa: 미토콘드리아 계통수의 뿌리가 아프리카(14–29만 년 전)",
"src": "W14-2 p.21",
"w": 1200,
"h": 789,
"tb": 1
},
{
"f": "tb/w142-human-3.jpg",
"cap": "농경의 확산: wave of advance 모델과 유럽 대립유전자 빈도 기울기",
"src": "W14-2 p.23",
"w": 1200,
"h": 488,
"tb": 1,
"book": "Brown, Genomes 3 (Garland Science 2007)"
}
],
"w15-mut": [
{
"f": "tb/w15-mut-1.jpg",
"cap": "돌연변이 위치별 종류: missense, nonsense, frameshift, promoter, splice-site",
"src": "W15-1 p.3",
"w": 817,
"h": 856,
"tb": 1
},
{
"f": "tb/w15-mut-2.jpg",
"cap": "Gain-of-function, loss-of-function(haploinsufficiency), dominant negative",
"src": "W15-1 p.4",
"w": 824,
"h": 862,
"tb": 1
},
{
"f": "tb/w15-mut-3.jpg",
"cap": "겸형 적혈구: β-글로빈 missense 하나로 적혈구 모양이 바뀐다",
"src": "W15-1 p.5",
"w": 796,
"h": 574,
"tb": 1
},
{
"f": "tb/w15-mut-4.jpg",
"cap": "낭포성 섬유증: CFTR 돌연변이 종류(Class I–VI)와 단백질 결함 위치",
"src": "W15-1 p.6",
"w": 487,
"h": 1004,
"tb": 1
}
],
"w15-inh": [
{
"f": "tb/w15-inh-1.jpg",
"cap": "상염색체 우성 가계도: 이형접합 부모 × 정상 → 자녀 위험 1/2",
"src": "W15-1 p.7",
"w": 1200,
"h": 446,
"tb": 1
},
{
"f": "tb/w15-inh-2.jpg",
"cap": "상염색체 열성 가계도: 보인자 부모 사이에서 1/4이 발병",
"src": "W15-1 p.9",
"w": 1200,
"h": 695,
"tb": 1
},
{
"f": "tb/w15-inh-3.jpg",
"cap": "관여 유전자좌가 늘수록 표현형 분포가 정규분포에 가까워진다(다인자 모델)",
"src": "W15-1 p.11",
"w": 433,
"h": 1001,
"tb": 1
},
{
"f": "tb/w15-inh-4.jpg",
"cap": "역치 모델: liability가 역치를 넘으면 발병, 성별에 따라 역치가 다를 수 있다",
"src": "W15-1 p.12",
"w": 579,
"h": 888,
"tb": 1
}
],
"w15-det": [
{
"f": "tb/w15-det-1.jpg",
"cap": "DNA 수준의 변이: SNP, STR, indel, CNV",
"src": "W15-1 p.15",
"w": 860,
"h": 1149,
"tb": 1
},
{
"f": "tb/w15-det-2.jpg",
"cap": "법의학 STR: 오토라디오그램과 모세관 전기영동 프로필",
"src": "W15-1 p.18",
"w": 898,
"h": 632,
"tb": 1
},
{
"f": "tb/w15-det-3.jpg",
"cap": "MstII 제한효소: 겸형 돌연변이가 인식 부위를 없애 1.3 kb 조각이 생긴다",
"src": "W15-1 p.19",
"w": 1200,
"h": 357,
"tb": 1
},
{
"f": "tb/w15-det-4.jpg",
"cap": "SNP 마이크로어레이: 형광 표지 DNA가 상보적인 probe에만 결합",
"src": "W15-1 p.21",
"w": 1200,
"h": 804,
"tb": 1
}
],
"w15-test": [
{
"f": "tb/w15-test-1.jpg",
"cap": "선별검사의 한계: 정상군과 보인자군의 크레아틴 키나아제 분포가 겹친다",
"src": "W15-1 p.26",
"w": 1200,
"h": 596,
"tb": 1
}
],
"w15-ai": [
{
"f": "figs/w15-ai-5.jpg",
"cap": "AlphaFold와 단백질 설계: 서열 → 구조 예측, 원하는 구조 → 서열 설계",
"src": "W15-2 p.27",
"w": 1200,
"h": 518
}
]
};
