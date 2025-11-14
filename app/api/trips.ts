import { User } from "./users";

// 여행 상품 데이터 타입 정의
export interface Trip {
  id: number;
  title: string;
  description: string;
  price: number;
  discount?: number;
  location: string;
  image?: string;
  tags?: string[];
}

// 모든 여행 상품 데이터 (사용자별로 필터링)
const allTrips: Trip[] = [
  // 동남아 여행 (홍길동 선호)
  {
    id: 1,
    title: "베트남 다낭 3박 4일",
    description: "5성급 호텔 · 노옵션 · 전일 조식",
    price: 416000,
    discount: 22,
    location: "베트남 다낭",
    tags: ["#다낭", "#베트남", "#특가"],
  },
  {
    id: 2,
    title: "베트남 나트랑 4박 5일",
    description: "해변 리조트 · 전일 조식 · 수영장",
    price: 520000,
    discount: 18,
    location: "베트남 나트랑",
    tags: ["#나트랑", "#베트남", "#해변"],
  },
  {
    id: 3,
    title: "필리핀 세부 3박 4일",
    description: "해변 리조트 · 스노클링 포함",
    price: 165000,
    discount: 12,
    location: "필리핀 세부",
    tags: ["#세부", "#필리핀", "#해변"],
  },
  {
    id: 4,
    title: "태국 방콕 4박 5일",
    description: "5성급 리조트 · 전일 조식 · 수영장",
    price: 652000,
    discount: 12,
    location: "태국 방콕",
    tags: ["#방콕", "#태국", "#리조트"],
  },
  // 일본 여행 (김철수 선호)
  {
    id: 5,
    title: "일본 오사카 2박 3일",
    description: "4성급 호텔 · 자유일정 포함",
    price: 600000,
    discount: 21,
    location: "일본 오사카",
    tags: ["#오사카", "#일본", "#자유일정"],
  },
  {
    id: 6,
    title: "일본 후쿠오카 온천 여행 3박 4일",
    description: "온천 호텔 · 전일 조식 · 온천 입욕",
    price: 750000,
    discount: 15,
    location: "일본 후쿠오카",
    tags: ["#후쿠오카", "#일본", "#온천"],
  },
  {
    id: 7,
    title: "일본 도쿄 맛집 투어 4박 5일",
    description: "미슐랭 레스토랑 · 가이드 투어",
    price: 1200000,
    discount: 10,
    location: "일본 도쿄",
    tags: ["#도쿄", "#일본", "#맛집"],
  },
  // 유럽 여행 (이영희 선호)
  {
    id: 8,
    title: "프랑스 파리 럭셔리 여행 5박 6일",
    description: "5성급 호텔 · 전일 조식 · 시내 투어",
    price: 3500000,
    discount: 8,
    location: "프랑스 파리",
    tags: ["#파리", "#유럽", "#럭셔리"],
  },
  {
    id: 9,
    title: "이탈리아 로마·피렌체 6박 7일",
    description: "5성급 호텔 · 전일 조식 · 가이드 투어",
    price: 4200000,
    discount: 10,
    location: "이탈리아",
    tags: ["#로마", "#유럽", "#장거리"],
  },
  {
    id: 10,
    title: "스위스 알프스 여행 4박 5일",
    description: "리조트 호텔 · 전일 조식 · 스키 패스",
    price: 3800000,
    discount: 12,
    location: "스위스",
    tags: ["#스위스", "#유럽", "#럭셔리"],
  },
];

// API에서 여행 상품 데이터를 가져오는 함수 (사용자별로 필터링)
export async function fetchTrips(userId?: number): Promise<Trip[]> {
  try {
    // 실제 API 호출 예시:
    // const response = await fetch(`https://api.example.com/trips?userId=${userId}`);
    // if (!response.ok) throw new Error('Failed to fetch trips');
    // return await response.json();

    await new Promise((resolve) => setTimeout(resolve, 1000)); // 로딩 시뮬레이션

    // 사용자 ID가 없으면 모든 여행 상품 반환
    if (!userId) {
      return allTrips;
    }

    // 사용자별 선호도에 따라 필터링
    // 실제로는 API에서 사용자 정보를 가져와서 필터링해야 함
    // 여기서는 간단하게 사용자 ID에 따라 다른 목록 반환

    if (userId === 1) {
      // 홍길동: 동남아 여행 선호
      return allTrips.filter(
        (trip) =>
          trip.location.includes("베트남") ||
          trip.location.includes("필리핀") ||
          trip.location.includes("태국")
      );
    } else if (userId === 2) {
      // 김철수: 일본 여행 선호
      return allTrips.filter((trip) => trip.location.includes("일본"));
    } else if (userId === 3) {
      // 이영희: 유럽 여행 선호
      return allTrips.filter(
        (trip) =>
          trip.location.includes("프랑스") ||
          trip.location.includes("이탈리아") ||
          trip.location.includes("스위스")
      );
    }

    // 기본값: 모든 여행 상품 반환
    return allTrips;
  } catch (error) {
    console.error("Failed to fetch trips:", error);
    throw error;
  }
}

// 사용자 정보를 기반으로 여행 상품 가져오기
export async function fetchTripsByUser(user: User): Promise<Trip[]> {
  return fetchTrips(user.id);
}
