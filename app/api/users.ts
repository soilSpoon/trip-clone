// 사용자 데이터 타입 정의
export interface User {
  id: number;
  name: string;
  email: string;
  membershipType: "basic" | "premium" | "vip";
  preferences?: string[];
}

// 현재 로그인한 사용자 정보를 가져오는 함수 (mock)
export async function getCurrentUser(): Promise<User> {
  try {
    // 실제 API 호출 예시:
    // const response = await fetch('https://api.example.com/users/me');
    // if (!response.ok) throw new Error('Failed to fetch user');
    // return await response.json();

    // 예제 데이터 반환 (실제 API가 없을 경우)
    await new Promise((resolve) => setTimeout(resolve, 500)); // 로딩 시뮬레이션

    // 로컬 스토리지에서 사용자 ID 가져오기 (없으면 기본값 사용)
    if (typeof window !== "undefined") {
      const savedUserId = localStorage.getItem("currentUserId");
      if (savedUserId) {
        return getUserById(parseInt(savedUserId));
      }
    }

    // 기본 사용자 반환
    return {
      id: 1,
      name: "홍길동",
      email: "hong@example.com",
      membershipType: "basic",
      preferences: ["동남아", "해변"],
    };
  } catch (error) {
    console.error("Failed to fetch user:", error);
    throw error;
  }
}

// 사용자 ID로 사용자 정보 가져오기
export async function getUserById(userId: number): Promise<User> {
  await new Promise((resolve) => setTimeout(resolve, 300));

  const users: User[] = [
    {
      id: 1,
      name: "홍길동",
      email: "hong@example.com",
      membershipType: "basic",
      preferences: ["동남아", "해변"],
    },
    {
      id: 2,
      name: "김철수",
      email: "kim@example.com",
      membershipType: "premium",
      preferences: ["일본", "온천", "맛집"],
    },
    {
      id: 3,
      name: "이영희",
      email: "lee@example.com",
      membershipType: "vip",
      preferences: ["유럽", "장거리", "럭셔리"],
    },
  ];

  const user = users.find((u) => u.id === userId);
  if (!user) {
    throw new Error(`User with id ${userId} not found`);
  }

  return user;
}

// 사용자 목록 가져오기 (사용자 선택용)
export async function getUsers(): Promise<User[]> {
  await new Promise((resolve) => setTimeout(resolve, 300));

  return [
    {
      id: 1,
      name: "홍길동",
      email: "hong@example.com",
      membershipType: "basic",
      preferences: ["동남아", "해변"],
    },
    {
      id: 2,
      name: "김철수",
      email: "kim@example.com",
      membershipType: "premium",
      preferences: ["일본", "온천", "맛집"],
    },
    {
      id: 3,
      name: "이영희",
      email: "lee@example.com",
      membershipType: "vip",
      preferences: ["유럽", "장거리", "럭셔리"],
    },
  ];
}
