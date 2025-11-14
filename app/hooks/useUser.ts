import { useQuery } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import { getCurrentUser, getUsers } from "../api/users";

export function useUser() {
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null);

  // 현재 사용자 정보 가져오기
  const {
    data: currentUser,
    isLoading: isLoadingUser,
  } = useQuery({
    queryKey: ["currentUser"],
    queryFn: getCurrentUser,
  });

  // 사용자 목록 가져오기 (사용자 선택용)
  const { data: users } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
  });

  // 로컬 스토리지에서 저장된 사용자 ID 불러오기 (초기 로드 시 한 번만)
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedUserId = localStorage.getItem("currentUserId");
      if (savedUserId && !selectedUserId) {
        setSelectedUserId(parseInt(savedUserId));
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 사용자 변경 핸들러
  const handleUserChange = (userId: number) => {
    setSelectedUserId(userId);
    if (typeof window !== "undefined") {
      localStorage.setItem("currentUserId", userId.toString());
    }
  };

  // 현재 활성화된 사용자 ID (선택된 사용자 또는 현재 사용자)
  const activeUserId = selectedUserId || currentUser?.id || null;

  return {
    currentUser,
    users,
    selectedUserId,
    activeUserId,
    isLoadingUser,
    handleUserChange,
  };
}

