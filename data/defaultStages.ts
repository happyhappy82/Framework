import { Stage } from '@/types';

export const defaultStages: Stage[] = [
  {
    id: 'vision',
    name: '비전설정',
    order: 1,
    status: 'pending',
    subStages: [
      {
        id: 'purpose',
        name: '목적 정의',
        order: 1,
        status: 'pending',
        checklist: [
          { id: '1', text: '왜 이 사업을 하는가 작성', completed: false },
          { id: '2', text: '얻고 싶은 것 선택 (돈/자유/임팩트/성장)', completed: false },
        ],
        memo: '',
      },
      {
        id: 'revenue-goal',
        name: '수익 목표',
        order: 2,
        status: 'pending',
        checklist: [
          { id: '1', text: '6개월 목표 설정', completed: false },
          { id: '2', text: '1년 목표 설정', completed: false },
          { id: '3', text: '3년 목표 설정', completed: false },
        ],
        memo: '',
      },
      {
        id: 'success-definition',
        name: '성공 정의',
        order: 3,
        status: 'pending',
        checklist: [
          { id: '1', text: '성공 기준 작성', completed: false },
          { id: '2', text: 'Exit 전략 선택', completed: false },
        ],
        memo: '',
      },
    ],
  },
  {
    id: 'entry-check',
    name: '진입체크',
    order: 2,
    status: 'pending',
    subStages: [
      {
        id: 'startup-type',
        name: '창업 유형',
        order: 1,
        status: 'pending',
        checklist: [
          { id: '1', text: '수요중심 vs 공급중심 결정', completed: false },
          { id: '2', text: '수요 확인 근거 작성', completed: false },
        ],
        memo: '',
      },
      {
        id: 'scalability',
        name: '확장성 검토',
        order: 2,
        status: 'pending',
        checklist: [
          { id: '1', text: '대표 이탈 가능성 검토', completed: false },
          { id: '2', text: '위임 가능성 검토', completed: false },
          { id: '3', text: '반복매출 구조 설계', completed: false },
        ],
        memo: '',
      },
      {
        id: 'market-validation',
        name: '시장 검증',
        order: 3,
        status: 'pending',
        checklist: [
          { id: '1', text: '시장 존재 여부 확인', completed: false },
          { id: '2', text: '경쟁사 분석', completed: false },
          { id: '3', text: '차별화 포인트 정의', completed: false },
        ],
        memo: '',
      },
      {
        id: 'final-decision',
        name: '최종 판단',
        order: 4,
        status: 'pending',
        checklist: [
          { id: '1', text: '진입 결정', completed: false },
          { id: '2', text: '리스크 정리', completed: false },
        ],
        memo: '',
      },
    ],
  },
  {
    id: 'roadmap',
    name: '로드맵',
    order: 3,
    status: 'pending',
    subStages: [
      { id: 'service-standard', name: '서비스표준안', order: 1, status: 'pending', checklist: [
        { id: '1', text: '서비스 정의 (한 문장)', completed: false },
        { id: '2', text: '타겟 고객 정의', completed: false },
        { id: '3', text: '제공 범위 정의', completed: false },
        { id: '4', text: '가격 체계 설정', completed: false },
      ], memo: '' },
      { id: 'sales-channel', name: '판매채널', order: 2, status: 'pending', checklist: [
        { id: '1', text: 'SNS 페르소나 정의', completed: false },
        { id: '2', text: '컨텐츠 기획', completed: false },
        { id: '3', text: '자동화 세팅', completed: false },
      ], memo: '' },
      { id: 'proposal', name: '제안서', order: 3, status: 'pending', checklist: [
        { id: '1', text: '제안서 템플릿 제작', completed: false },
      ], memo: '' },
      { id: 'contracts', name: '계약서/견적서', order: 4, status: 'pending', checklist: [
        { id: '1', text: '계약서 템플릿', completed: false },
        { id: '2', text: '견적서 템플릿', completed: false },
        { id: '3', text: '명함 제작', completed: false },
      ], memo: '' },
      { id: 'db-meeting', name: 'DB수집/미팅', order: 5, status: 'pending', checklist: [
        { id: '1', text: '리드 수집 채널 정의', completed: false },
        { id: '2', text: '미팅 프로세스 정의', completed: false },
      ], memo: '' },
      { id: 'quote-contract', name: '견적/계약전달', order: 6, status: 'pending', checklist: [
        { id: '1', text: '견적서 발송 프로세스', completed: false },
        { id: '2', text: '계약서 발송 프로세스', completed: false },
      ], memo: '' },
      { id: 'onboarding', name: '온보딩', order: 7, status: 'pending', checklist: [
        { id: '1', text: '온보딩 체크리스트 작성', completed: false },
        { id: '2', text: '온보딩 문서 작성', completed: false },
      ], memo: '' },
      { id: 'service-delivery', name: '서비스제공', order: 8, status: 'pending', checklist: [
        { id: '1', text: '서비스 제공 프로세스 정의', completed: false },
        { id: '2', text: '품질 관리 체크포인트', completed: false },
      ], memo: '' },
      { id: 'periodic-care', name: '주기별 처세', order: 9, status: 'pending', checklist: [
        { id: '1', text: '정기 커뮤니케이션 일정', completed: false },
        { id: '2', text: '고객 만족도 관리', completed: false },
      ], memo: '' },
      { id: 'repurchase', name: '재구매', order: 10, status: 'pending', checklist: [
        { id: '1', text: '재구매 유도 전략', completed: false },
        { id: '2', text: '재구매율 목표 설정', completed: false },
      ], memo: '' },
      { id: 'delegation', name: '위임 시작', order: 11, status: 'pending', checklist: [
        { id: '1', text: '프로세스 문서화', completed: false },
        { id: '2', text: '매뉴얼 작성', completed: false },
        { id: '3', text: '담당자 교육', completed: false },
      ], memo: '' },
    ],
  },
  {
    id: 'quarterly-planning',
    name: '분기기획',
    order: 4,
    status: 'pending',
    subStages: [
      { id: 'sales-planning', name: '영업기획', order: 1, status: 'pending', checklist: [
        { id: '1', text: '영업 목표 설정', completed: false },
        { id: '2', text: '타겟 리스트 작성', completed: false },
      ], memo: '' },
      { id: 'channel-planning', name: '채널기획', order: 2, status: 'pending', checklist: [
        { id: '1', text: '마케팅 채널 선정', completed: false },
        { id: '2', text: '광고 예산 배분', completed: false },
      ], memo: '' },
      { id: 'service-planning', name: '서비스기획', order: 3, status: 'pending', checklist: [
        { id: '1', text: '서비스 개선점 도출', completed: false },
      ], memo: '' },
      { id: 'operation-planning', name: '운영기획', order: 4, status: 'pending', checklist: [
        { id: '1', text: '인력 계획', completed: false },
        { id: '2', text: '비용 구조 검토', completed: false },
      ], memo: '' },
      { id: 'finance-planning', name: '재무기획', order: 5, status: 'pending', checklist: [
        { id: '1', text: '매출/비용 예측', completed: false },
        { id: '2', text: '현금흐름 관리', completed: false },
      ], memo: '' },
    ],
  },
  {
    id: 'kpi',
    name: 'KPI설정',
    order: 5,
    status: 'pending',
    subStages: [
      { id: 'revenue-kpi', name: '매출 지표', order: 1, status: 'pending', checklist: [
        { id: '1', text: '월 매출 목표', completed: false },
        { id: '2', text: '월 순이익 목표', completed: false },
      ], memo: '' },
      { id: 'customer-kpi', name: '고객 지표', order: 2, status: 'pending', checklist: [
        { id: '1', text: '신규 고객 목표', completed: false },
        { id: '2', text: '이탈률 목표', completed: false },
      ], memo: '' },
      { id: 'sales-kpi', name: '영업 지표', order: 3, status: 'pending', checklist: [
        { id: '1', text: '리드 수 목표', completed: false },
        { id: '2', text: '전환율 목표', completed: false },
      ], memo: '' },
      { id: 'marketing-kpi', name: '마케팅 지표', order: 4, status: 'pending', checklist: [
        { id: '1', text: 'CAC 목표', completed: false },
        { id: '2', text: 'LTV 목표', completed: false },
      ], memo: '' },
    ],
  },
  {
    id: 'research',
    name: '자료조사',
    order: 6,
    status: 'pending',
    subStages: [
      { id: 'market-research', name: '시장 조사', order: 1, status: 'pending', checklist: [
        { id: '1', text: 'TAM/SAM/SOM 분석', completed: false },
        { id: '2', text: '시장 트렌드 조사', completed: false },
      ], memo: '' },
      { id: 'competitor-research', name: '경쟁사 조사', order: 2, status: 'pending', checklist: [
        { id: '1', text: '경쟁사 맵핑', completed: false },
        { id: '2', text: '경쟁 우위 분석', completed: false },
      ], memo: '' },
      { id: 'customer-research', name: '고객 조사', order: 3, status: 'pending', checklist: [
        { id: '1', text: '고객 페르소나 정의', completed: false },
        { id: '2', text: '고객 인터뷰 5명+', completed: false },
      ], memo: '' },
      { id: 'keyword-research', name: '키워드 조사', order: 4, status: 'pending', checklist: [
        { id: '1', text: '검색량 조사', completed: false },
        { id: '2', text: '연관 키워드 정리', completed: false },
      ], memo: '' },
    ],
  },
  {
    id: 'emotion-design',
    name: '감정설계',
    order: 7,
    status: 'pending',
    subStages: [
      { id: 'target-emotion', name: '목표 감정', order: 1, status: 'pending', checklist: [
        { id: '1', text: '최종 목표 감정 정의', completed: false },
        { id: '2', text: '단계별 목표 감정 정의', completed: false },
      ], memo: '' },
      { id: 'touchpoint-design', name: '터치포인트 설계', order: 2, status: 'pending', checklist: [
        { id: '1', text: '첫 인상 설계', completed: false },
        { id: '2', text: '구매 결정 설계', completed: false },
        { id: '3', text: '온보딩 설계', completed: false },
      ], memo: '' },
      { id: 'negative-prevention', name: '부정감정 방지', order: 3, status: 'pending', checklist: [
        { id: '1', text: '피해야 할 감정 정의', completed: false },
        { id: '2', text: '방지 방법 작성', completed: false },
      ], memo: '' },
    ],
  },
  {
    id: 'implementation',
    name: '구현',
    order: 8,
    status: 'pending',
    subStages: [
      { id: 'product', name: '서비스/제품', order: 1, status: 'pending', checklist: [
        { id: '1', text: 'MVP 정의', completed: false },
        { id: '2', text: '핵심 기능 구현', completed: false },
      ], memo: '' },
      { id: 'sales-tools', name: '영업 도구', order: 2, status: 'pending', checklist: [
        { id: '1', text: '웹사이트/랜딩페이지', completed: false },
        { id: '2', text: '제안서/소개자료', completed: false },
      ], memo: '' },
      { id: 'operation-tools', name: '운영 도구', order: 3, status: 'pending', checklist: [
        { id: '1', text: '계약서/견적서 템플릿', completed: false },
        { id: '2', text: 'CRM 세팅', completed: false },
      ], memo: '' },
      { id: 'marketing-channel', name: '마케팅 채널', order: 4, status: 'pending', checklist: [
        { id: '1', text: 'SNS 계정 생성', completed: false },
        { id: '2', text: '컨텐츠 제작', completed: false },
      ], memo: '' },
    ],
  },
  {
    id: 'validation',
    name: '검증',
    order: 9,
    status: 'pending',
    subStages: [
      { id: 'hypothesis', name: '가설 정의', order: 1, status: 'pending', checklist: [
        { id: '1', text: '핵심 가설 작성', completed: false },
        { id: '2', text: '검증 방법 정의', completed: false },
      ], memo: '' },
      { id: 'test-execution', name: '검증 실행', order: 2, status: 'pending', checklist: [
        { id: '1', text: '고객 인터뷰', completed: false },
        { id: '2', text: '랜딩페이지 테스트', completed: false },
        { id: '3', text: '사전판매 테스트', completed: false },
      ], memo: '' },
      { id: 'result-analysis', name: '결과 분석', order: 3, status: 'pending', checklist: [
        { id: '1', text: '검증 결과 정리', completed: false },
        { id: '2', text: 'Go/No-Go 판단', completed: false },
      ], memo: '' },
    ],
  },
  {
    id: 'revision',
    name: '수정',
    order: 10,
    status: 'pending',
    subStages: [
      { id: 'feedback-collection', name: '피드백 수집', order: 1, status: 'pending', checklist: [
        { id: '1', text: '피드백 소스 정의', completed: false },
        { id: '2', text: '피드백 수집', completed: false },
      ], memo: '' },
      { id: 'improvement', name: '개선점 도출', order: 2, status: 'pending', checklist: [
        { id: '1', text: '개선 영역 분류', completed: false },
        { id: '2', text: '우선순위 결정', completed: false },
      ], memo: '' },
      { id: 'revision-execution', name: '수정 실행', order: 3, status: 'pending', checklist: [
        { id: '1', text: '수정 실행', completed: false },
        { id: '2', text: '효과 측정', completed: false },
      ], memo: '' },
      { id: 'learning', name: '학습 기록', order: 4, status: 'pending', checklist: [
        { id: '1', text: '배운 것 정리', completed: false },
        { id: '2', text: '다음에 적용할 것 정리', completed: false },
      ], memo: '' },
    ],
  },
];
