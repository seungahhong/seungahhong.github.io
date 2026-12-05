---
layout: post
title: 'RAG vs CAG vs KAG — LLM이 모르는 지식을 쓰게 하는 세 가지 방법, 언제 무엇을 쓸까'
date: 2026-12-05
published: 2026-12-05
category: AI 엔지니어링
tags: ['RAG', 'LLM', '컨텍스트엔지니어링']
comments: true
thumbnail: './assets/05/thumbnail.png'
github: ''
---

# RAG vs CAG vs KAG: 검색하거나, 미리 싣거나, 그래프 위에서 추론하거나

LLM은 학습 시점 이후의 데이터도, 우리 회사 내부 문서도 모릅니다. 이 빈칸을 메우는 방법을 세 가지로 나눈 인포그래픽이 최근 많이 공유됐습니다. GenAI.works의 **"RAG vs CAG vs KAG — How LLMs use knowledge they were never trained on"** 입니다.

> **Search it → RAG · Preload it → CAG · Reason over it → KAG**
> (검색 → RAG · 사전 로드 → CAG · 논리적 검토 → KAG)

외우기 좋은 요약입니다. 그런데 이 세 줄이 원 논문과 정말 맞을까요? 2025년 이후 연구는 무엇을 더 알려 줄까요? 이 글은 인포그래픽의 설명을 **원 논문(CAG·KAG)과 2025년 이후 논문·공식 문서·엔지니어링 블로그**에 대어 보고, 인포그래픽이 단순화하면서 빠뜨린 조건과 함정을 채워 넣은 정리입니다.

## ✍️ 한 줄 요약

> **인포그래픽의 구분은 출발점으로는 맞지만, 세 방식은 경쟁자가 아니라 섞어 쓰는 부품입니다.** 그리고 각 방식의 장점으로 적힌 문구("검색 없이 즉시 답", "모든 단계를 설명 가능")에는 인포그래픽에 없는 조건이 붙습니다.

### 요약

- **RAG**: 인포그래픽이 그린 "청크 → 벡터 top-k → 프롬프트 삽입"은 **가장 기본형(naive) RAG**입니다. 2025년 기준 실무 RAG는 하이브리드 검색(벡터 + BM25), 리랭킹, 청크에 문맥 붙이기, 에이전트형 라우팅까지 갑니다. "RAG is dead"라는 주장이 겨냥한 것도 검색 전체가 아니라 이 기본형입니다.
- **CAG**: 원 논문(WWW '25 short paper)의 정의와 3단계는 인포그래픽과 맞습니다. 다만 실험은 **Llama 3.1 8B 하나, 21k–85k 토큰 코퍼스**에 한정됐습니다. 가장 큰 세트에서는 BM25 RAG보다 정확도가 낮았고, 큰 속도 향상 수치는 **RAG 대비가 아니라 "캐시 없이 매번 전체 문서를 넣는 방식" 대비**입니다. 저자들도 FAQ·콜센터 같은 작은 지식 베이스용이라고 선을 긋고, 결론에서 **캐시 + 검색 하이브리드**를 제안합니다.
- **KAG**: "지식 그래프 기반 생성"을 뜻하는 일반 용어가 아니라 **Ant Group이 OpenSPG 위에 만든 특정 프레임워크의 이름**입니다. 실제 구조는 그래프만 쓰지 않고 **그래프와 원문 청크를 서로 색인해 벡터 검색과 함께 쓰는 하이브리드**입니다. 일반 범주를 가리키려면 **GraphRAG**가 더 정확한 말입니다.
- **2025년 이후 독립 벤치마크의 공통 결론**: 보편적 승자는 없습니다. 단순 사실 질의는 RAG가, 멀티홉·비교·추론은 롱컨텍스트나 그래프 쪽이 낫고, 입력이 길어질수록 모든 모델의 성능이 떨어집니다(context rot). 그래프는 **구축 비용과 추출 누락**이라는 대가를 치릅니다.
- **실무 결론**: 기본값은 잘 만든 RAG에 두고, 작고 안정적인 공통 지식은 **프롬프트 캐싱**으로 미리 싣고, 엔티티 간 관계를 여러 번 건너야 하는 질문이 많을 때만 그래프를 더하는 순서가 비용 대비 안전합니다.

| 방식 | 인포그래픽의 한 줄 | 원 출처로 확인한 실제 모습 | 인포그래픽에 없는 조건 |
| --- | --- | --- | --- |
| **RAG** | 크고 자주 바뀌는 지식을 검색해서 넣는다 | 맞음. 단 그린 것은 기본형 | 청크가 문맥을 잃음, 비교·멀티홉 질문에 약함 |
| **CAG** | 작고 안정적인 지식을 미리 싣고 KV 캐시로 즉시 답한다 | 정의는 맞음. 3단계 중 Cache Reset이 빠짐 | 컨텍스트가 길수록 품질 저하, 캐시 무효화·TTL·비용 |
| **KAG** | 연결된 전문 지식을 그래프 위에서 단계별로 추론한다 | 특정 프레임워크. 그래프 + 벡터 하이브리드 | 그래프 구축 비용, 추출 누락, 수치 대부분이 벤더 자체 보고 |

> 📌 **수치 읽는 법**: 이 글의 수치는 모두 출처와 실험 조건을 함께 적었습니다. **"벤더 자체 보고"** 는 기법을 만든 회사나 저자가 직접 잰 값이고, **"독립 벤치마크"** 는 제3자 연구진이 여러 방법을 같은 조건으로 비교한 값입니다. 앞의 것은 방향만, 뒤의 것은 크기까지 참고하는 편이 안전합니다.

아래부터는 상세 내용입니다.

---

## 📋 목차

1. [왜 세 가지 방법이 필요한가](#왜-세-가지-방법이-필요한가)
2. [인포그래픽 한눈에 보기](#인포그래픽-한눈에-보기)
3. [RAG — 검색해서 넣는다](#rag--검색해서-넣는다)
4. [CAG — 미리 싣고 캐시한다](#cag--미리-싣고-캐시한다)
5. [KAG — 그래프 위에서 추론한다](#kag--그래프-위에서-추론한다)
6. [인포그래픽이 단순화하면서 놓친 것](#인포그래픽이-단순화하면서-놓친-것)
7. [언제 무엇을 쓸까](#언제-무엇을-쓸까)
8. [섞어 쓰는 패턴](#섞어-쓰는-패턴)
9. [마무리](#마무리)

## 왜 세 가지 방법이 필요한가

LLM의 지식은 학습 데이터에서 멈춰 있습니다. 모델에게 새 지식을 주는 방법은 크게 두 갈래입니다.

1. **가중치를 바꾼다** — 파인튜닝. 비싸고, 지식이 바뀔 때마다 다시 해야 하고, 어디서 나온 답인지 추적하기 어렵습니다.
2. **입력(컨텍스트)에 넣는다** — 모델은 그대로 두고 질문할 때 필요한 지식을 같이 줍니다.

RAG·CAG·KAG는 모두 두 번째 갈래입니다. 차이는 **"무엇을, 언제, 어떤 형태로 컨텍스트에 넣느냐"** 입니다.

- **RAG**: 질문이 올 때마다 **필요한 조각만 찾아서** 넣는다
- **CAG**: 질문이 오기 전에 **전부 넣어 두고** 처리 결과를 재사용한다
- **KAG**: 지식을 미리 **엔티티와 관계로 구조화**해 두고, 질문을 그 구조 위의 풀이 계획으로 바꾼다

결국 세 방식 모두 컨텍스트 엔지니어링의 문제입니다. 제한된 컨텍스트 창에 무엇을 담을지를 다른 방식으로 정하는 것입니다.

## 인포그래픽 한눈에 보기

인포그래픽은 세 열을 같은 틀로 그립니다. 어떤 지식에 맞는지, 그리고 3단계 흐름입니다.

| | **RAG** | **CAG** | **KAG** |
| --- | --- | --- | --- |
| **맞는 지식** | Large, changing knowledge<br>컨텍스트 창보다 크고 자주 바뀜 | Stable, bounded knowledge<br>컨텍스트 창에 들어갈 만큼 작음 | Expert, connected knowledge<br>엔티티·관계로 연결된 사실 |
| **01** | **Chunk & embed**<br>문서를 청크로 쪼개 벡터로 저장 | **Preload everything**<br>모든 문서를 컨텍스트에 한 번 로드 | **Build a knowledge graph**<br>엔티티·링크를 원문 텍스트에 연결 |
| **02** | **Retrieve top matches**<br>질문과 벡터 유사도가 높은 청크 검색 | **Save the KV cache**<br>처리된 상태를 저장해 재사용 | **Reason step by step**<br>질문을 그래프 위의 단계별 계획으로 |
| **03** | **Augment & answer**<br>가장 적합한 청크를 프롬프트에 삽입 | **Answer instantly**<br>검색 단계 없이 매우 낮은 지연 | **Traceable answer**<br>모든 단계를 설명 가능 |

축이 깔끔합니다. **지식의 크기·변경 빈도(RAG ↔ CAG)** 와 **지식의 연결 구조(KAG)** 입니다. 아래에서 열마다 원 출처와 대조해 보겠습니다.

## RAG — 검색해서 넣는다

### 인포그래픽이 그린 것은 "기본형 RAG"

인포그래픽의 RAG 3단계는 틀리지 않았습니다. 다만 LlamaIndex가 **"naive top-k retrieval"** 이라고 부르는 가장 기본형입니다. 청크를 벡터 DB에 넣고, 질문 임베딩과 가장 가까운 k개를 가져오는 방식입니다([LlamaIndex, 2025-05](https://www.llamaindex.ai/blog/rag-is-dead-long-live-agentic-retrieval)).

이 기본형에는 잘 알려진 실패 모드가 있습니다.

- **청크가 문맥을 잃는다**: 문서를 수백 토큰 단위로 쪼개면 각 청크는 자기가 어디서 왔는지 모릅니다. Anthropic의 예시가 대표적입니다. `"The company's revenue grew by 3% over the previous quarter"`라는 청크만으로는 어느 회사의 어느 분기인지 알 수 없습니다([Anthropic, Contextual Retrieval](https://www.anthropic.com/engineering/contextual-retrieval)). Jina AI의 late chunking 논문도 "Its", "the city"처럼 앞 청크의 "Berlin"을 가리키는 대용어가 따로 임베딩되면서 의미를 잃는 문제를 지적합니다([Günther et al., 2409.04701](https://arxiv.org/abs/2409.04701)).
- **여러 조각을 모아야 하는 질문에 약하다**: 서로 떨어진 청크를 모두 정확히 가져와야 하는 비교 질문이 RAG의 가장 큰 약점입니다. LaRA 벤치마크에서 비교 과제의 RAG–롱컨텍스트 정확도 격차는 평균 **15.22%(32k) / 14.30%(128k)** 로 과제 중 가장 컸습니다([LaRA, 2502.09977](https://arxiv.org/abs/2502.09977), 독립 벤치마크).

### 2025년의 RAG는 어디까지 왔나

기본형의 약점을 메우는 기법은 대부분 이미 "기본기"가 됐습니다.

| 기법 | 하는 일 | 근거 |
| --- | --- | --- |
| **하이브리드 검색** | 벡터 검색 + BM25 키워드 검색을 합친다 | 아래 Contextual Retrieval 수치 |
| **리랭킹** | 넓게 가져온 후보를 별도 모델로 다시 정렬한다 | 같음 |
| **Contextual Retrieval** | LLM으로 청크마다 "이 청크가 문서 어디에 있는지" 설명을 붙여 임베딩·BM25에 넣는다 | Anthropic, 2024-09 |
| **Late chunking** | 긴 문서를 통째로 임베딩 모델에 통과시킨 뒤 나중에 청크로 자른다 | Jina AI, 2409.04701 |
| **에이전트형 검색** | 질의 유형에 따라 청크/파일 단위·인덱스를 에이전트가 고른다 | LlamaIndex, 2025-05 |

Anthropic의 자체 실험(코드베이스·소설·논문 등 평균, 지표는 top-20 검색 실패율)에서 실패율은 다음처럼 줄었습니다. 벤더 자체 보고 수치입니다.

| 구성 | top-20 검색 실패율 | 감소율 |
| --- | --- | --- |
| 기본 임베딩 | 5.7% | — |
| + Contextual Embeddings | 3.7% | 35% |
| + Contextual BM25 (하이브리드) | 2.9% | 49% |
| + 리랭킹 | 1.9% | 67% |

Late chunking의 저자 자체 실험(모델 3종 × BeIR 4개 데이터셋 평균 nDCG@10)에서는 개선이 **상대 2.7–3.6%(절대 1.5–1.9%p)** 로 크지 않았습니다. 저자들은 무관한 텍스트에 짧은 정답을 심은 합성 데이터셋에서는 효과가 없고, 일부 독해 과제에서는 큰 청크의 naive chunking이 더 낫다고 직접 밝힙니다. 은탄환이 아니라 **추가 LLM 호출 없이 얻는 작은 개선** 정도로 보는 게 맞습니다.

이 블로그의 [시맨틱 + 키워드 하이브리드 검색 RAG 구축](/ko/posts/2026-06-01-RAG/) 글에서 만든 시스템(Dense + Sparse + RRF, BGE 리랭커, Contextual Chunking)이 바로 이 "2025년식 RAG"의 구성입니다.

### "RAG is dead"의 실제 근거

롱컨텍스트 모델이 나올 때마다 "RAG is dead"가 반복됩니다. 그런데 이 말을 쓰는 글을 읽어 보면 겨냥하는 대상이 좁습니다.

- LlamaIndex의 글은 제목이 "RAG is dead, long live agentic retrieval"이지만, 결론부 소제목은 **"Naive RAG is dead"** 입니다. 에이전트형 검색 전략이 이제 기본 요건이라는 주장입니다. 단, 정량 근거가 없는 제품 튜토리얼입니다.
- Hamel Husain이 정리한 시리즈([2025-07](https://hamel.dev/notes/llm/rag/not_dead.html))도 비판받아야 할 것은 **"문서를 벡터 DB에 넣고 코사인 유사도만 쓰던 2023년식 구현"** 이라고 정리합니다. 모델은 학습 시점에 고정돼 있고, 100만 토큰 창이 생겨도 질문마다 전부 넣는 방식의 경제성은 그대로라는 것입니다.

즉 2025년 이후의 논쟁은 "검색이 필요한가"가 아니라 **"어떤 검색을, 얼마나 똑똑하게 하느냐"** 로 옮겨 갔습니다.

## CAG — 미리 싣고 캐시한다

### 원 논문이 말하는 CAG

CAG는 Chan et al.의 **"Don't Do RAG: When Cache-Augmented Generation is All You Need for Knowledge Tasks"** ([arXiv 2412.15605](https://arxiv.org/abs/2412.15605), v1 2024-12-20, v2 2025-02-23)에서 나왔습니다. **ACM Web Conference 2025(WWW '25) Companion에 5쪽 short paper**로 실렸습니다.

논문의 정의는 인포그래픽과 같습니다. 관련 자료 전체를 롱컨텍스트 LLM에 미리 넣고, 그 처리 결과인 KV 캐시를 저장해 두었다가 추론 때 검색 없이 답합니다. 논문의 3단계는 이렇습니다.

1. **External Knowledge Preloading** — 문서 전체를 모델에 통과시켜 KV 캐시를 만들고 디스크나 메모리에 저장
2. **Inference** — 저장된 캐시와 질문을 함께 넣어 답 생성
3. **Cache Reset** — 질문 때문에 캐시 뒤에 붙은 토큰을 잘라내 캐시를 초기 상태로 되돌림

인포그래픽의 01·02는 1단계를 둘로 나눈 것이고, 03 "Answer instantly"는 2단계에 해당합니다. **3단계 Cache Reset은 빠져 있습니다.** 질문이 쌓일수록 캐시가 길어지지 않게 하는 운영 단계라 실제 구현에서는 필요합니다.

> 💡 **KV 캐시란?** 트랜스포머는 토큰을 처리하면서 각 층의 Key·Value 텐서를 계산합니다. 같은 앞부분(prefix)을 다시 처리할 때 이 텐서를 재사용하면 그만큼의 연산을 건너뛸 수 있습니다. CAG는 이 재사용을 "지식 문서 전체"에 적용한 것입니다.

### 실험 조건은 생각보다 좁다

제목은 "Don't Do RAG"지만 실험 범위는 작습니다([arXiv v2 본문](https://arxiv.org/html/2412.15605v2), [공식 구현](https://github.com/hhhuang/CAG)).

- **모델**: Llama 3.1 8B 하나(입력 최대 128k 토큰). 논문 서론은 이 모델의 **유효 컨텍스트 길이를 32K**로 인용하는데, 실험한 HotPotQA 중·대 세트(43k·85k)는 이보다 깁니다.
- **데이터**: SQuAD 1.0과 HotPotQA에서 뽑은 **21k–85k 토큰** 코퍼스. HotPotQA 전체(7,405개 문서, 약 1,000만 토큰)는 창에 안 들어가서 부분집합만 썼습니다.
- **지표**: BERTScore 하나. EM/F1은 없습니다.
- **비교 대상 RAG**: BM25(sparse)와 OpenAI 임베딩(dense)의 top-1/3/5/10. **리랭커나 하이브리드 검색은 없습니다.**

### 정확도: 격차는 작고, 가장 큰 세트에서는 역전

v2 Table 2의 BERTScore입니다.

| 데이터셋(크기) | CAG | 최고 RAG |
| --- | --- | --- |
| HotPotQA Small (21k) | **0.7951** | 0.7676 (sparse top-5) |
| HotPotQA Medium (43k) | **0.7821** | 0.7633 |
| HotPotQA Large (85k) | 0.7407 | **0.7535** (sparse top-5) |
| SQuAD Large (50k) | **0.7734** | 0.7658 |

CAG가 대부분 이기지만 격차는 0.01–0.03 수준입니다. **가장 큰 HotPotQA Large에서는 BM25 RAG top-3·top-5보다 낮습니다.** 저자들도 데이터가 커질수록 격차가 줄어드는 것을 롱컨텍스트 성능 저하로 설명하고, sparse가 dense를 이긴 걸 보면 데이터셋이 충분히 어렵지 않을 수 있다고 인정합니다.

### 지연: "Answer instantly"는 무엇과 비교한 말인가

인포그래픽의 "매우 낮은 지연"이 가장 조심해야 할 문구입니다. v2 Table 3(HotPotQA, 초)을 보면 이렇습니다.

| 크기 | CAG | 캐시 없이 전체 문서 입력 | BM25 RAG top-3 (검색 + 생성) |
| --- | --- | --- | --- |
| Small (21k) | 0.85 | 9.32 | **약 0.74** |
| Medium (43k) | 1.41 | 26.37 | **약 0.72** |
| Large (85k) | 2.26 | 92.08 | **약 0.67** |

- 10–40배라는 극적인 속도 향상은 **RAG 대비가 아니라 "KV 캐시 없이 매번 전체 문서를 넣는 방식" 대비**입니다(배수는 표에서 필자 계산).
- **BM25 RAG top-3는 모든 크기에서 CAG보다 빠릅니다.** Large에서는 약 3.4배입니다. CAG가 일관되게 이기는 상대는 dense RAG top-10(약 3초)뿐입니다.
- CAG 자체의 생성 시간도 지식 크기에 따라 0.85 → 1.41 → 2.26초로 늘어납니다.

초록의 표현도 정확히는 **"검색 지연을 없앤다(eliminates retrieval latency)"** 입니다. 검색 단계가 없다는 것과 전체 응답이 가장 빠르다는 것은 다른 말입니다.

### 저자들 스스로 그은 선

논문은 RAG 전면 대체를 주장하지 않습니다.

- 적용 범위: **"제한적이고 관리 가능한 크기"** 의 지식. 예시는 **소규모 기업 내부 지식 베이스, FAQ, 콜센터**입니다.
- 한계: 모든 문서를 컨텍스트에 넣어야 하므로 **훨씬 큰 데이터셋에는 비현실적**이고, 컨텍스트가 아주 길면 성능이 떨어질 수 있다고 적습니다.
- 결론: **"기본 컨텍스트는 미리 싣고, 예외적이거나 아주 구체적인 질문에만 검색을 쓰는"** 하이브리드를 제안합니다.

논문이 다루지 않은 것도 있습니다. **문서가 바뀌었을 때의 캐시 무효화, 캐시 노후화, 토큰 비용, API 프롬프트 캐싱**은 본문에 등장하지 않습니다. 인포그래픽의 "Stable"이라는 조건도 초록에는 없는 표현입니다. 다만 캐시가 문서 스냅샷이라는 구조상 당연한 전제이고, 후속 연구([Agrawal et al., 2505.08261](https://arxiv.org/abs/2505.08261))가 이 점을 명시합니다. 사전 로드된 캐시는 한 시점의 지식 베이스를 반영할 뿐이라, 이후 갱신은 캐시를 다시 만들기 전까지 모델에 보이지 않습니다.

### 2025년 이후: "컨텍스트에 들어가면 된다"는 전제가 흔들린다

CAG의 핵심 전제는 "창에 들어가기만 하면 모델이 잘 쓴다"입니다. 2025년 이후 연구는 이 전제에 조건을 붙입니다.

**① Context Rot (Chroma, 2025-07-14)** — [보고서](https://www.trychroma.com/research/context-rot)는 GPT-4.1, Claude 4, Gemini 2.5, Qwen3 등 **18개 모델**을 평가했습니다. 과제 난이도를 고정하고 입력 길이만 늘린 **모든 실험에서 성능이 떨어졌습니다.**

- LongMemEval 기반 실험에서 정답에 필요한 부분만 담은 입력(평균 약 300토큰)이 무관한 대화 이력까지 담은 전체 입력(평균 약 113k 토큰)보다 **모든 모델에서 유의하게 높은 성능**을 냈습니다. thinking 모드를 켜도 격차가 남았습니다.
- 정답과 주제는 비슷하지만 답은 아닌 **방해 문장(distractor)이 하나만 있어도** 성능이 떨어지고, 그 영향은 입력이 길수록 커졌습니다. CAG처럼 문서를 많이 미리 실을수록 "비슷하지만 틀린 정보"가 섞일 위험이 커진다는 뜻입니다.
- 주의할 점이 두 가지 있습니다. 이 보고서는 **"lost in the middle"식 위치 효과를 재현하지 않았습니다**(11개 위치에서 눈에 띄는 차이 없음). 그래서 context rot과 lost-in-the-middle을 같은 현상으로 묶으면 부정확합니다. 또 결론은 "RAG가 낫다"가 아니라 **"정보가 컨텍스트에 있느냐보다 어떻게 제시되느냐가 중요하다"** 입니다. 벡터 DB 벤더의 비동료심사 보고서라는 점도 감안해야 합니다.

**② LaRA (2025-02, 독립 벤치마크)** — [RAG와 롱컨텍스트를 비교한 벤치마크](https://arxiv.org/abs/2502.09977)입니다. 2,326개 케이스, 오픈소스 7개 + 상용 4개 모델을 평가했고, 결론은 부제 그대로 **"No Silver Bullet"** 입니다.

- **32k에서는 롱컨텍스트가 평균 2.4% 높았지만, 128k에서는 RAG가 3.68% 높아 역전됐습니다.**
- 약한 모델일수록 RAG의 이득이 큽니다(128k에서 Mistral-Nemo-12B는 RAG가 38.12% 높음). GPT-4o, Claude 3.5 Sonnet처럼 롱컨텍스트에 강한 모델은 대체로 전체 입력이 나았습니다.
- **환각 탐지는 모델 크기와 상관없이 RAG가 확실히 우세한 유일한 과제**였습니다. 반대로 추론·비교 과제는 롱컨텍스트가 앞섰습니다.
- 단, RAG 쪽은 600토큰 청크 × 5개, 리랭킹 없는 기본 구성입니다.

**③ The Token Tax (2026-06, 독립 학술 케이스 스터디)** — [제조 안전교육 매뉴얼로 RAG와 롱컨텍스트를 비교한 연구](https://arxiv.org/abs/2606.20898)입니다(gpt-5.4-mini/nano, 972개 답변).

- 매번 전체 문서를 넣는 방식의 정답률이 **73.1%로 시맨틱 RAG 65.4%보다 7.7%p 높았고**, 통계적으로 유의했습니다(McNemar p=0.0049).
- 대신 질의당 입력 토큰이 **약 247,754 대 8,399로 약 26배**였습니다. 이 비용 추정에는 프롬프트 캐싱 할인이 반영되지 않았습니다.
- 지연은 롱컨텍스트 평균 4.69초, RAG 5.09–5.40초로 **유의한 차이가 없었습니다.** "토큰이 많아 느리다"는 통념도, "검색이 없어서 훨씬 빠르다"는 주장도 이 실측에서는 확인되지 않았습니다.
- 저자들의 권고는 **하이브리드**입니다. 싼 RAG를 기본값으로 두고, RAG 신뢰도가 낮거나 멀티홉 종합이 필요하거나 문서 집합이 충분히 작을 때만 롱컨텍스트를 씁니다.

### KV 캐시 vs API 프롬프트 캐싱 — 같은 원리, 다른 운영 조건

CAG 논문의 KV 캐시는 **모델 내부 상태에 직접 접근할 수 있는 자체 호스팅 환경**을 전제로 합니다. 공식 구현도 KV 캐시를 파일로 저장합니다(`--kvcache file`). 반면 Claude·GPT·Gemini를 API로 쓰는 대부분의 팀에게 CAG는 **프롬프트 캐싱**으로 구현됩니다. 원리는 같습니다. 같은 앞부분의 KV 텐서를 제공사가 재사용합니다([Lumer et al., 2601.06007](https://arxiv.org/abs/2601.06007)). 하지만 운영 조건이 다릅니다.

| 항목 | 논문의 CAG (자체 호스팅) | API 프롬프트 캐싱 |
| --- | --- | --- |
| 캐시 수명 | 직접 관리. 디스크에 저장하면 영구 | **TTL이 있음**. Claude는 기본 5분 / 유료 옵션 1시간, 쓸 때마다 갱신. OpenAI도 수 분에서 최대 24시간 |
| 무효화 조건 | 문서가 바뀌면 다시 계산 | **앞부분이 한 글자라도 다르면 그 뒤 전부 미스** |
| 비용 | GPU 메모리(캐시 크기만큼) | Claude 기준 **쓰기 1.25배(5분) / 2배(1시간), 읽기 0.1배**. 캐시 히트도 공짜가 아님. Gemini 명시적 캐싱은 저장 시간 요금이 따로 붙음 |
| 지연 이득 | 프리필 생략 | **첫 토큰까지의 시간(TTFT)만 줄어듦**. Claude 문서는 출력 생성에는 효과가 없다고 명시 |
| 최소 크기 | 없음 | 제공사·모델별 최소 토큰 수가 있음(예: 1,024 토큰) |

출처: [Claude 프롬프트 캐싱 문서](https://platform.claude.com/docs/en/build-with-claude/prompt-caching), [OpenAI 프롬프트 캐싱 가이드](https://developers.openai.com/api/docs/guides/prompt-caching), [Lumer et al., 2601.06007](https://arxiv.org/abs/2601.06007). 가격·TTL은 자주 바뀌므로 도입할 때 공식 문서를 다시 확인하세요.

프롬프트 캐싱의 효과를 독립적으로 잰 연구도 있습니다. PwC 저자들의 **"Don't Break the Cache"** ([2601.06007](https://arxiv.org/abs/2601.06007), 2026-01, 비동료심사)는 1만 토큰 시스템 프롬프트를 쓰는 에이전트 세션에서 다음을 측정했습니다.

- 프롬프트 캐싱으로 **API 비용 41–80% 절감, TTFT 6–31% 개선**(초록은 13–31%라고 쓰지만 본문 4.1절과 표에는 Gemini 6.1%가 있습니다).
- 캐시 가능한 앞부분이 클수록 절감 폭이 커져서, **5만 토큰 프롬프트에서 GPT-5.2 89%, Claude Sonnet 4.5 88%** 를 아꼈습니다. "크고 안정적인 앞부분"이라는 CAG식 구성에 가장 가까운 데이터입니다.
- 반대로 **"전부 캐시"가 항상 빠르지는 않았습니다.** GPT-4o는 전체 컨텍스트를 캐시하자 TTFT가 캐시가 없을 때보다 8.8% **나빠졌고**, 시스템 프롬프트만 캐시하면 30.9% 좋아졌습니다. 재사용되지 않는 동적 내용까지 캐시에 쓰는 비용 때문이라는 해석입니다. Claude Sonnet 4.5에서는 이 역효과가 없어서 제공사마다 다릅니다.
- 이 연구는 비용과 지연만 쟀고 **답의 정확도는 재지 않았습니다.**

참고로 Anthropic은 2024년 9월에 이미 **"지식 베이스가 20만 토큰(약 500쪽)보다 작으면 RAG 없이 전체를 프롬프트에 넣으라"** 고 권했습니다([Contextual Retrieval](https://www.anthropic.com/engineering/contextual-retrieval)). CAG의 선택 기준을 벤더 공식 가이드가 먼저 제시한 셈입니다. 같은 회사의 프롬프트 캐싱 문서는 캐싱과 검색을 **대체재가 아니라 보완재**로 설명합니다. 도구·지시문·검색된 문서에 캐시 브레이크포인트를 따로 두면, RAG 문서를 갱신해도 앞쪽 캐시는 깨지지 않습니다.

## KAG — 그래프 위에서 추론한다

### KAG는 일반 용어가 아니라 고유명사다

인포그래픽은 KAG를 RAG·CAG와 나란히 일반 기법처럼 놓습니다. 하지만 KAG는 **Ant Group 지식그래프 팀(저장대 공동)이 OpenSPG 엔진 위에 만든 특정 프레임워크의 이름**입니다([Liang et al., arXiv 2409.13731](https://arxiv.org/abs/2409.13731), 2024-09; [OpenSPG/KAG](https://github.com/OpenSPG/KAG), Apache-2.0). "지식 그래프를 써서 생성을 돕는 방법"이라는 일반 범주는 보통 **GraphRAG**라고 부르고, Microsoft GraphRAG·LightRAG·HippoRAG 2 등이 여기에 속합니다. 그래프 RAG 벤치마크 논문들도 KAG를 GraphRAG 계열의 한 방법으로 언급합니다([GraphRAG-Bench, 2506.05690](https://arxiv.org/abs/2506.05690)).

그래서 인포그래픽의 KAG 열은 **"KAG라는 제품"과 "GraphRAG라는 범주"가 섞인 설명**으로 읽는 게 정확합니다.

### 실제 구조: 그래프만 쓰지 않는다

논문은 KAG를 다섯 가지 요소로 정의합니다.

1. **LLM 친화적 지식 표현**(LLMFriSPG) — DIKW 계층에 맞춘 스키마
2. **그래프와 원문 청크의 상호 색인**(mutual indexing) — 그래프 노드가 원문 청크를 가리키고, 청크도 그래프를 가리킴
3. **논리형식 기반 하이브리드 추론 엔진**(logical-form-guided solver)
4. **의미 추론 기반 지식 정렬**(knowledge alignment)
5. **KAG용 모델 능력 강화**

모듈로 보면 **KAG-Builder(오프라인 색인 구축) / KAG-Solver(풀이) / KAG-Model** 세 부분입니다. README는 지금도 kag-model은 추후 공개라고 적고 있습니다.

인포그래픽의 3단계(그래프 구축 → 단계별 추론 → 추적 가능한 답)는 이 중 2·3번을 단순화한 것입니다. 특히 두 가지가 다릅니다.

- **"그래프 위를 걷는다"가 전부가 아닙니다.** Solver는 planning·reasoning·retrieval 세 종류의 연산자로 질문을 자연어 + 논리 함수가 섞인 풀이 과정으로 바꿉니다. 각 단계는 `Retrieval`(구조화 + 비구조화 정보 검색), `Math`(수치 계산), `Deduce`(추론), `Output` 중 하나이고, **Math·Deduce는 그래프 순회가 아닙니다**([KAG-Thinker, 2506.17728](https://arxiv.org/abs/2506.17728)).
- **벡터 검색을 버리지 않습니다.** 논문의 동기 자체가 "지식 그래프와 벡터 검색의 장점을 모두 쓰는 것"입니다. 그래서 인포그래픽의 "RAG vs KAG" 대립 구도는 과한 단순화입니다. KAG는 RAG를 포함하는 하이브리드에 가깝습니다.

### 성능 수치: 대부분 벤더 자체 보고

원 논문(DeepSeek-V2 백본, 각 1,000문항)의 F1은 다음과 같습니다.

| 데이터셋 | IRCoT + HippoRAG | KAG | F1 상대 개선 |
| --- | --- | --- | --- |
| HotpotQA | 63.7 | 76.2 | 19.6% |
| 2WikiMultiHopQA | 57.1 | 76.2 | 33.5% |
| MuSiQue | 36.5 | 48.7 | — |

> ⚠️ arXiv 목록 페이지의 초록은 "19.6% on 2wiki and 33.5% on hotpotQA"로 **데이터셋이 뒤바뀌어** 있습니다. 표의 산술과 맞는 것은 논문 본문 쪽(HotpotQA 19.6%, 2Wiki 33.5%)입니다. 본문의 "F1 12.5%, 19.1%, 12.2% 개선"도 상대 개선율이 아니라 절대 포인트 차이입니다.

2025년 릴리스 노트의 자체 벤치마크(HippoRAG가 제공한 문서 1만 건·질문 1천 건, Qwen2.5-72B, bge-m3)에서는 이렇습니다([KAG 0.8 릴리스 노트](https://openspg.github.io/v2/blog/recent_posts/release_notes/0.8), 2025-06-27).

| EM / F1 | Naive RAG | HippoRAG 2 | PIKE-RAG | KAG-V0.8 |
| --- | --- | --- | --- | --- |
| MuSiQue | 0.248 / 0.357 | 0.289 / 0.404 | 0.383 / 0.498 | **0.432 / 0.569** |
| 2Wiki | 0.448 / 0.512 | 0.542 / 0.618 | 0.630 / 0.720 | **0.692 / 0.784** |
| HotpotQA | 0.566 / 0.704 | 0.557 / 0.694 | 0.558 / 0.686 | **0.625 / 0.772** |

눈여겨볼 점은 **HotpotQA에서 Naive RAG가 그래프 계열인 HippoRAG 2·PIKE-RAG를 EM·F1에서 앞선다**는 것입니다. 그래프 방식이 항상 단순 RAG를 이기지는 않습니다. **Microsoft GraphRAG와 LightRAG는 이 표에 없습니다.**

Ant Group 내부 실서비스 수치도 있습니다. 전자정부 Q&A(492건)에서 NaiveRAG 정밀도 66.5 / 재현율 52.6 대비 **KAG 91.6 / 71.8**입니다. 정밀도는 크게 올랐지만 재현율은 70% 안팎이라, "전문 도메인 문제를 해결한다"보다는 "틀린 답을 크게 줄인다"가 정확한 표현입니다.

### 2025년 이후의 KAG

| 버전 | 날짜 | 주요 내용 |
| --- | --- | --- |
| v0.6 | 2025-01-07 | 도메인 지식 주입, 스키마 커스터마이징, 요약형 과제 지원 |
| v0.7 | 2025-04-17 | 프레임워크 리팩터링, 정적/반복 플래닝, MCP 호환, **경량 구축 모드** |
| v0.8.0 | 2025-06-27 | **KAG-Thinker** 모델 적응, MCP 전면 지원, 다중 인덱스 유형 |

- **경량 구축(v0.7)**: KAG 팀은 그래프 구축 비용을 **"커뮤니티의 가장 큰 우려"** 라고 직접 인정합니다. 7B 모델로 구축하고 72B 모델로 답하는 모드를 도입해, 10만 자 문서의 구축 토큰 비용을 **4.63위안 → 0.479위안(89% 절감)** 으로 줄였고, 정확도는 벤치마크별 **1.2–3.1% 하락**했다고 보고합니다(벤더 자체 측정).
- **다중 인덱스(v0.8)**: 이제 지식 그래프 하나가 아니라 KnowledgeUnit(그래프 트리플의 강화판)·Outline·Summary·Chunk·AtomicQuery·Table 등 여러 인덱스를 골라 씁니다. 릴리스 노트는 인덱스 선택을 **구축 비용과 효과 사이의 절충**으로 설명합니다. 인포그래픽의 "Build a knowledge graph" 한 줄보다 훨씬 넓습니다.
- **KAG-Thinker(2025-06)**: 질문 분해·풀이를 전담하는 작은 LLM(7B)으로 KAG를 다회차 사고 프레임워크로 확장했습니다. 7개 QA 벤치마크에서 기존 최고 학습형 검색 모델(ReSearch)보다 평균 EM 4.1점 높았다고 보고합니다(저자 자체 보고, 학습 데이터가 테스트 벤치마크 2개와 겹침). 7B Thinker로 바꾸면 안정성은 오르지만 72B 플래너보다 평균 정확도는 낮고, Math·Deduce 실행은 여전히 72B에 의존한다고 논문이 직접 밝힙니다.
- 2026-12-05 GitHub 기준 최신 태그 릴리스는 여전히 **v0.8.0**입니다. 저장소 커밋은 이어지고 있지만 1년 반 가까이 새 태그가 없으니, 도입한다면 유지보수 상태를 먼저 확인하세요.

### 독립 벤치마크가 말하는 그래프 RAG

KAG를 직접 포함한 독립 벤치마크는 찾지 못했습니다. 대신 **GraphRAG 범주 전체**를 비교한 2025년 연구 두 편이 KAG 열을 읽을 때 좋은 기준이 됩니다.

**① RAG vs. GraphRAG: A Systematic Evaluation** ([Han et al., 2502.11371](https://arxiv.org/abs/2502.11371), KDD '26)

- **보편적 승자가 없는 보완 관계**입니다. 단일 홉·세부 사실 질의는 RAG, 멀티홉·추론 질의는 GraphRAG가 낫습니다. 격차는 몇 포인트 수준입니다.
- **추출된 그래프는 불완전합니다.** LLM으로 만든 그래프에 정답 엔티티가 들어 있는 비율이 **HotpotQA 65.8%, NQ 65.5%** 에 그쳤습니다. 트리플만으로 검색하면 F1이 RAG의 절반 수준(HotpotQA 25.02 vs 60.04)으로 떨어집니다. **"Build a knowledge graph" 단계가 숨기는 가장 큰 함정은 추출 누락**입니다.
- **구축 비용**: MultiHop-RAG 기준 구축 시간이 RAG 135초 대 KG-GraphRAG 7,702초(약 57배)입니다. 그래프를 만드는 모델 품질에 성능이 민감해서(그래프 없음 65.77 → GPT-4o-mini 구축 71.17 → GPT-4o 구축 75.08), 품질을 올리려면 비용이 더 듭니다.
- 그래프 요약 방식(Community-GraphRAG Global)은 "정보 없음"이 정답인 질의에서 정확도 19.27%(RAG 96.01%)로, **세부 근거를 잃으면 환각이 늘어납니다.**

**② When to use Graphs in RAG / GraphRAG-Bench** ([Xiang et al., 2506.05690](https://arxiv.org/abs/2506.05690))

- **단순 사실 검색은 기본 RAG(리랭킹 포함)가 그래프 계열과 같거나 낫습니다.** Novel 데이터셋에서 RAG 60.92 vs MS-GraphRAG 49.29, LightRAG 58.62, HippoRAG2 60.14입니다.
- **복잡한 추론에서는 그래프가 앞서지만 고르지 않습니다.** Novel에서 HippoRAG2 53.38 vs RAG 42.93으로 차이가 뚜렷하지만, Medical에서는 약 3점 차이이고 MS-GraphRAG 등은 오히려 RAG보다 낮았습니다.
- **토큰 팽창**: 질의당 평균 프롬프트 토큰이 벡터 RAG 879, HippoRAG2 1,008, MS-GraphRAG(local) 38,707입니다.
- **색인 비용**: 약 56k 토큰짜리 책 1권을 색인하는 데 MS-GraphRAG는 약 65만 토큰, HippoRAG2는 약 33만 토큰을 썼습니다(GPT-4o-mini 기준).

### "Traceable answer"의 조건

KAG는 풀이 과정이 논리형식으로 남기 때문에 **어떤 단계에서 무엇을 근거로 답했는지 추적하기 쉬운 것은 사실**입니다. 하지만 추적할 수 있다고 해서 맞는 것은 아닙니다. 논문 6절이 직접 밝힌 한계는 다음과 같습니다.

- 구축과 풀이 모두에서 **LLM을 여러 번 호출**해야 하고, 플래닝 단계가 하위 질문과 논리 함수를 함께 출력하므로 단순 분해보다 **생성 토큰이 약 2배**입니다.
- OpenIE는 그래프 구축 문턱을 낮추지만 지식 정렬을 어렵게 만들고, 전문가 스키마 기반 추출은 엄밀하지만 **인건비가 높습니다.** 잘못 추출된 지식은 그대로 오답이 됩니다.

## 인포그래픽이 단순화하면서 놓친 것

| 방식 | 인포그래픽의 문구 | 빠진 조건·함정 | 근거 |
| --- | --- | --- | --- |
| RAG | Chunk & embed | 청크가 문맥을 잃음. Contextual Retrieval·late chunking이 대응책 | Anthropic, Jina AI |
| RAG | Retrieve top matches | 벡터 top-k만으로는 부족. 하이브리드 + 리랭킹이 실무 기본값 | Anthropic, LlamaIndex |
| RAG | (멀티홉) | 떨어진 여러 청크를 모아야 하는 비교 질문에 가장 약함 | LaRA |
| CAG | Small enough to fit | 창에 들어가도 길수록 품질이 떨어짐. 방해 문장 하나로도 저하 | Chroma, CAG 논문 자체 |
| CAG | Save the KV cache | API에서는 TTL이 있고, 앞부분이 바뀌면 캐시 전체 미스. 쓰기 할증 | Claude·OpenAI 문서 |
| CAG | Answer instantly | 큰 속도 향상은 "캐시 없는 전체 입력" 대비. BM25 RAG보다는 느림 | CAG 논문 Table 3 |
| CAG | (3단계) | Cache Reset 단계 누락 | CAG 논문 |
| CAG | (비용) | 미리 실은 양에 비례해 질의마다 토큰 비용. 캐시 없이 계산하면 RAG의 약 26배 | Token Tax |
| KAG | (이름) | 일반 범주가 아니라 Ant Group의 특정 프레임워크. 범주명은 GraphRAG | KAG 논문, GitHub |
| KAG | Build a knowledge graph | 구축 비용(RAG의 수십 배 시간), 추출 누락(정답 엔티티 약 65%만 포함), 스키마 인건비 | RAG vs GraphRAG, KAG 논문 |
| KAG | Reason step by step | 그래프 순회만이 아니라 벡터 검색·수치 계산·추론을 섞는 하이브리드 | KAG 논문, KAG-Thinker |
| KAG | Traceable answer | 추적 가능 ≠ 정확. 수치 대부분이 벤더 자체 보고 | KAG 논문 6절 |

## 언제 무엇을 쓸까

인포그래픽의 "Search it · Preload it · Reason over it"을 실무 질문으로 바꾸면 다음과 같습니다.

| 질문 | RAG 쪽으로 | CAG(프롬프트 캐싱) 쪽으로 | GraphRAG/KAG 쪽으로 |
| --- | --- | --- | --- |
| **지식 규모** | 컨텍스트 창보다 크다 | 창의 일부에 넉넉히 들어간다(Anthropic 가이드: 20만 토큰 미만) | 규모보다 연결 구조가 문제 |
| **변경 빈도** | 자주 바뀐다(증분 색인) | 거의 안 바뀐다(바뀌면 캐시 재작성) | 가끔 바뀐다(그래프 재구축 비용 감수) |
| **질문 유형** | 단일 사실, 세부 조회 | 문서 전체를 아우르는 요약·비교 | 엔티티 사이를 여러 번 건너는 멀티홉 |
| **지연** | 검색 단계만큼 추가 | 캐시 히트 시 TTFT 단축 | 플래닝·다회 호출로 가장 김 |
| **비용** | 질의당 낮음, 색인 비용 낮음 | 질의당 미리 실은 양에 비례(캐시 읽기도 과금) | 구축 비용이 가장 큼 |
| **설명 가능성** | 검색된 청크를 출처로 제시 | 어느 부분을 근거로 했는지 불분명 | 풀이 단계가 논리형식으로 남음 |
| **모델 의존성** | 약한 모델에서도 이득이 큼 | 롱컨텍스트에 강한 모델이어야 함 | 플래닝을 잘하는 큰 모델이 필요 |

판단 순서를 흐름으로 그리면 이렇습니다.

```text
지식이 컨텍스트 창에 넉넉히 들어가는가? (수만 토큰 수준)
├─ 예 → 자주 바뀌는가?
│       ├─ 아니오 → 전부 넣고 프롬프트 캐싱 (CAG)
│       │           └─ 답이 흔들리면? → 관련 부분만 골라 넣기 (context rot 대응)
│       └─ 예     → 안정적인 부분만 캐시 + 바뀌는 부분은 검색 (하이브리드)
└─ 아니오 → 하이브리드 검색 + 리랭킹 RAG를 기본값으로
            └─ 멀티홉·관계 질문이 많고 정확도가 비용보다 중요한가?
                ├─ 예     → 그래프 인덱스 추가 (GraphRAG / KAG)
                └─ 아니오 → RAG 개선(Contextual Retrieval, 에이전트형 검색)에 먼저 투자
```

## 섞어 쓰는 패턴

2025년 이후 근거들이 한 방향을 가리킵니다. **셋 중 하나를 고르는 문제가 아니라 섞는 문제**라는 것입니다.

**① 캐시 + 검색** — 가장 흔하고 근거도 가장 많습니다.

- CAG 원 논문 결론: 기본 컨텍스트는 미리 싣고, 예외적인 질문에만 검색을 씁니다.
- Anthropic 프롬프트 캐싱 문서: 도구·지시문·검색 문서에 캐시 브레이크포인트를 따로 둬서, RAG 문서가 바뀌어도 앞쪽 캐시는 유지합니다(최대 4개).
- Token Tax 논문: 싼 RAG를 기본으로, 신뢰도가 낮거나 멀티홉 종합이 필요할 때만 롱컨텍스트를 씁니다.
- 실무에서 가장 쉬운 형태는 **시스템 프롬프트 + 제품 공통 지식(수만 토큰)을 캐시하고, 질문별 세부 사항만 검색해 뒤에 붙이는 것**입니다. "Don't Break the Cache" 연구가 보여 주듯 **안정적인 앞부분만 캐시하는 것**이 가장 일관된 이득을 냈습니다.

**② 그래프 + 벡터** — KAG 자체가 이 패턴입니다.

- KAG는 그래프와 원문 청크를 서로 색인하고, 풀이 단계마다 그래프 검색과 텍스트 검색을 골라 씁니다.
- RAG vs GraphRAG 논문은 두 하이브리드 전략을 비교했습니다. 질의 유형을 분류해 한쪽으로 보내는 **Selection(+1.1%)** 과 양쪽 결과를 합치는 **Integration(+6.4%)** 입니다(MultiHop-RAG, Llama 3.1-70B, 최고 베이스라인 대비). Integration이 더 좋지만 모든 질의에 두 파이프라인을 다 돌려야 합니다.
- 실무 GraphRAG 연구([Min et al., 2507.03226](https://arxiv.org/abs/2507.03226))는 벡터 유사도와 1-hop 그래프 순회를 RRF로 합치고, LLM 대신 의존 구문 분석으로 트리플을 뽑아 GPT-4o 기반 구축 대비 **94% 성능(61.87% vs 65.83%)** 을 냈다고 보고합니다. 단일 도메인(ABAP 코드 마이그레이션) 결과입니다.

**③ 라우팅** — 질문마다 다른 경로로 보냅니다.

- LaRA의 부제가 "No Silver Bullet for LC or RAG **Routing**"인 이유입니다. 모델·컨텍스트 길이·과제 유형에 따라 답이 달라지니 질의별로 고르는 수밖에 없습니다.
- LlamaIndex의 `auto_routed` 모드는 가벼운 에이전트가 질의마다 청크 검색 / 파일 전체 / 메타데이터 기반 검색 중 하나를 고릅니다.

이 블로그의 [LLM Wiki](/ko/posts/2026-06-02-LLM-WIKI/) 글도 같은 맥락에 있습니다. 원본을 매번 검색하는 대신 LLM이 지식을 위키로 **미리 정리해 두고**(사전 로드에 가까움), 필요하면 지식 그래프로 확장합니다(그래프 쪽).

## 마무리

인포그래픽의 세 줄 요약은 **"지식을 어떻게 컨텍스트에 넣을 것인가"를 처음 생각할 때 쓰기 좋은 지도**입니다. 다만 원 논문과 2025년 이후 연구에 대어 보니 세 가지를 덧붙여야 했습니다.

첫째, **장점 문구에는 비교 대상이 숨어 있습니다.** CAG의 "Answer instantly"는 캐시 없는 전체 입력 대비이지 RAG 대비가 아니고, KAG의 "Traceable"은 정확하다는 뜻이 아닙니다. 수치를 인용할 때는 무엇과 비교했는지, 누가 쟀는지를 같이 봐야 합니다.

둘째, **"창에 들어간다"와 "모델이 잘 쓴다"는 다릅니다.** 18개 모델 모두 입력이 길어질수록 성능이 떨어졌고, 128k에서는 RAG가 롱컨텍스트를 역전했습니다. 컨텍스트 창이 커질수록 무엇을 넣을지 고르는 일이 오히려 중요해집니다.

셋째, **셋은 경쟁자가 아니라 부품입니다.** CAG 논문은 결론에서 검색과 섞기를 제안하고, KAG는 그래프와 벡터 검색을 섞는 구조이며, 독립 벤치마크는 모두 보편적 승자가 없다고 말합니다.

**도입 전 점검 체크리스트:**

- ✅ 지식 베이스의 토큰 수를 실제로 세어 봤는가 (20만 토큰 미만이면 전부 넣기부터 시험)
- ✅ RAG를 쓴다면 하이브리드 검색 + 리랭킹 + 청크 문맥 보강이 들어가 있는가
- ✅ 프롬프트 캐싱을 쓴다면 **안정적인 내용이 앞에, 바뀌는 내용이 뒤에** 오도록 순서를 잡았는가
- ✅ 캐시 TTL·쓰기 할증·최소 토큰 수를 고려해 비용을 계산했는가
- ✅ 긴 컨텍스트를 넣었을 때와 관련 부분만 넣었을 때의 정답률을 **우리 데이터로** 비교해 봤는가
- ✅ 그래프를 도입하기 전에 멀티홉 질문 비율과 그래프 구축·유지 비용을 따져 봤는가
- ✅ 인용하는 벤치마크가 벤더 자체 보고인지 독립 벤치마크인지 구분했는가

---

# 참고 문서

**인포그래픽**

- GenAI.works, "RAG vs CAG vs KAG — How LLMs use knowledge they were never trained on" (인포그래픽)

**원 논문**

- Chan et al., [Don't Do RAG: When Cache-Augmented Generation is All You Need for Knowledge Tasks](https://arxiv.org/abs/2412.15605) (arXiv 2412.15605, WWW '25 Companion, [DOI](https://doi.org/10.1145/3701716.3715490)) · [공식 구현](https://github.com/hhhuang/CAG)
- Liang et al., [KAG: Boosting LLMs in Professional Domains via Knowledge Augmented Generation](https://arxiv.org/abs/2409.13731) (arXiv 2409.13731) · [OpenSPG/KAG](https://github.com/OpenSPG/KAG)

**2025년 이후 논문**

- Zhang et al., [KAG-Thinker: Interactive Thinking and Deep Reasoning in LLMs via Knowledge-Augmented Generation](https://arxiv.org/abs/2506.17728) (2025-06)
- Li et al., [LaRA: Benchmarking Retrieval-Augmented Generation and Long-Context LLMs — No Silver Bullet for LC or RAG Routing](https://arxiv.org/abs/2502.09977) (2025-02)
- Han et al., [RAG vs. GraphRAG: A Systematic Evaluation and Key Insights](https://arxiv.org/abs/2502.11371) (2025-02, KDD '26)
- Xiang et al., [When to use Graphs in RAG: A Comprehensive Analysis for Graph Retrieval-Augmented Generation](https://arxiv.org/abs/2506.05690) (2025-06)
- Min et al., [Towards Practical GraphRAG: Efficient Knowledge Graph Construction and Hybrid Retrieval at Scale](https://arxiv.org/abs/2507.03226) (2025-07)
- Agrawal et al., [Enhancing Cache-Augmented Generation (CAG) with Adaptive Contextual Compression for Scalable Knowledge Integration](https://arxiv.org/abs/2505.08261) (2025-05)
- Lumer et al., [Don't Break the Cache: An Evaluation of Prompt Caching for Long-Horizon Agentic Tasks](https://arxiv.org/abs/2601.06007) (2026-01)
- Hamilton et al., [The Token Tax of Epistemic Accuracy: Comparing RAG and Long-Context Architectures for Document-Grounded Generative AI Applications](https://arxiv.org/abs/2606.20898) (2026-06)
- Günther et al., [Late Chunking: Contextual Chunk Embeddings Using Long-Context Embedding Models](https://arxiv.org/abs/2409.04701) (v3 2025-07)

**공식 문서 · 엔지니어링 블로그**

- Chroma, [Context Rot: How Increasing Input Tokens Impacts LLM Performance](https://www.trychroma.com/research/context-rot) (2025-07-14)
- Anthropic, [Introducing Contextual Retrieval](https://www.anthropic.com/engineering/contextual-retrieval) (2024-09)
- Claude Docs, [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)
- OpenAI, [Prompt caching](https://developers.openai.com/api/docs/guides/prompt-caching)
- OpenSPG, [KAG 0.8 릴리스 노트](https://openspg.github.io/v2/blog/recent_posts/release_notes/0.8) (2025-06-27)
- LlamaIndex, [RAG is dead, long live agentic retrieval](https://www.llamaindex.ai/blog/rag-is-dead-long-live-agentic-retrieval) (2025-05)
- Hamel Husain, [Stop Saying RAG Is Dead](https://hamel.dev/notes/llm/rag/not_dead.html) (2025-07)

**이전 글**

- [시맨틱(의미 기반) + 키워드 하이브리드 검색 RAG 구축](/ko/posts/2026-06-01-RAG/) · [LLM Wiki: RAG를 넘어 지식을 미리 정리해 두는 위키 패턴](/ko/posts/2026-06-02-LLM-WIKI/)
