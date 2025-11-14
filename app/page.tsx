"use client";

import DraggableScrollContainer from "./components/DraggableScrollContainer";
import { useUser } from "./hooks/useUser";
import { useTrips } from "./hooks/useTrips";

export default function Home() {
  const { currentUser, users, activeUserId, isLoadingUser, handleUserChange } =
    useUser();

  const {
    trips,
    isLoading: isLoadingTrips,
    isError,
    error,
  } = useTrips({
    userId: activeUserId,
    enabled: !!currentUser || activeUserId !== null,
  });

  const isLoading = isLoadingUser || isLoadingTrips;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* 상단 헤더 */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col items-center space-y-4">
            <div className="w-full flex items-center justify-between">
              <h1 className="text-2xl font-bold text-blue-600">
                즐거운 여행을 쉽게 트립스토어
              </h1>
              {/* 사용자 정보 및 선택 */}
              <div className="flex items-center space-x-3">
                {currentUser && (
                  <div className="flex items-center space-x-2">
                    <div className="text-right">
                      <p className="text-sm font-semibold text-gray-800">
                        {currentUser.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {currentUser.membershipType === "basic" && "일반 회원"}
                        {currentUser.membershipType === "premium" &&
                          "프리미엄 회원"}
                        {currentUser.membershipType === "vip" && "VIP 회원"}
                      </p>
                    </div>
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-blue-600 font-semibold">
                        {currentUser.name.charAt(0)}
                      </span>
                    </div>
                  </div>
                )}
                {users && users.length > 0 && (
                  <select
                    value={activeUserId || ""}
                    onChange={(e) => handleUserChange(parseInt(e.target.value))}
                    className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {users.map((user) => (
                      <option key={user.id} value={user.id}>
                        {user.name} ({user.membershipType})
                      </option>
                    ))}
                  </select>
                )}
              </div>
            </div>
            <div className="w-full max-w-2xl">
              <a
                href="#"
                className="flex items-center justify-between w-full bg-white border-2 border-gray-200 rounded-lg px-4 py-3 hover:border-blue-500 transition-colors"
              >
                <span className="text-gray-500">어디로 떠나고 싶으세요?</span>
                <svg
                  className="w-5 h-5 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* 메인 컨텐츠 */}
      <main className="grow container mx-auto px-4 py-6 pb-24">
        {/* 카테고리 배너 */}
        <section className="mb-8">
          <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-hide">
            <div className="shrink-0 bg-white rounded-lg shadow-md p-4 min-w-[140px] text-center cursor-pointer hover:shadow-lg transition-shadow">
              <p className="font-semibold text-sm">땡처리 특가</p>
              <p className="text-xs text-gray-500 mt-1">#긴급모객</p>
            </div>
            <div className="shrink-0 bg-white rounded-lg shadow-md p-4 min-w-[140px] text-center cursor-pointer hover:shadow-lg transition-shadow">
              <p className="font-semibold text-sm">지방출발</p>
              <p className="text-xs text-gray-500 mt-1">부산·대구·청주</p>
            </div>
            <div className="shrink-0 bg-white rounded-lg shadow-md p-4 min-w-[140px] text-center cursor-pointer hover:shadow-lg transition-shadow">
              <p className="font-semibold text-sm">기간한정 할인</p>
              <p className="text-xs text-gray-500 mt-1">빅세일 특가</p>
            </div>
            <div className="shrink-0 bg-white rounded-lg shadow-md p-4 min-w-[140px] text-center cursor-pointer hover:shadow-lg transition-shadow">
              <p className="font-semibold text-sm">연말연시 여행</p>
              <p className="text-xs text-gray-500 mt-1">한 해의 마무리</p>
            </div>
            <div className="shrink-0 bg-white rounded-lg shadow-md p-4 min-w-[140px] text-center cursor-pointer hover:shadow-lg transition-shadow">
              <p className="font-semibold text-sm">베트남 인기</p>
              <p className="text-xs text-gray-500 mt-1">#다낭 #나트랑</p>
            </div>
            <div className="shrink-0 bg-white rounded-lg shadow-md p-4 min-w-[140px] text-center cursor-pointer hover:shadow-lg transition-shadow">
              <p className="font-semibold text-sm">베트남 1인 전용</p>
              <p className="text-xs text-gray-500 mt-1">싱글차지</p>
            </div>
          </div>
        </section>

        {/* 초특가 핫딜 섹션 */}
        <section className="mb-8">
          <div className="bg-linear-to-r from-red-500 to-pink-500 rounded-lg p-6 mb-6 text-white">
            <h2 className="text-2xl font-bold mb-2">초특가 핫딜</h2>
            <p className="text-sm opacity-90">
              종료까지 4일 남음 · 여행 할인, 큰 게 왔다
            </p>
            <p className="text-sm mt-2 opacity-80">
              트립스토어 빅세일 START 초특가에 최대 혜택까지 준비 완료!
            </p>
          </div>
          {isLoading && (
            <div className="text-center py-8">
              <p className="text-gray-600">여행 상품을 불러오는 중...</p>
            </div>
          )}
          {isError && (
            <div className="text-center py-8">
              <p className="text-red-600">
                데이터를 불러오는 중 오류가 발생했습니다:{" "}
                {error instanceof Error ? error.message : "알 수 없는 오류"}
              </p>
            </div>
          )}
          {trips && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {trips.map((trip) => (
                <div
                  key={trip.id}
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                >
                  <div className="h-48 bg-linear-to-br from-blue-200 to-purple-200"></div>
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="bg-red-500 text-white text-xs px-2 py-1 rounded">
                        특가
                      </span>
                      <button className="text-gray-400 hover:text-red-500">
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                          />
                        </svg>
                      </button>
                    </div>
                    <h3 className="font-semibold text-sm mb-2 line-clamp-2">
                      {trip.title}
                    </h3>
                    <p className="text-xs text-gray-500 mb-2">
                      {trip.description}
                    </p>
                    <div className="flex items-center justify-between">
                      {trip.discount && (
                        <span className="text-red-500 font-bold">
                          {trip.discount}%
                        </span>
                      )}
                      <span className="text-gray-700 font-semibold">
                        {trip.price.toLocaleString()}원 부터
                      </span>
                    </div>
                    {trip.tags && trip.tags.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1">
                        {trip.tags.map((tag, idx) => (
                          <span
                            key={idx}
                            className="text-xs text-blue-600 bg-blue-50 px-2 py-0.5 rounded"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
          <div className="text-center mt-4">
            <button className="text-blue-600 font-semibold hover:underline">
              더 보러가기
            </button>
          </div>
        </section>

        {/* 연말연시 여행 섹션 */}
        <section className="mb-8">
          <div className="mb-4">
            <h2 className="text-2xl font-bold mb-2">
              이번 연말연시엔 해외여행 어때요?
            </h2>
            <p className="text-gray-600">
              길고 추운 겨울, 낭만을 찾아 떠나 보세요! 올해 가장 인기 있었던
              여행지만 모아왔어요.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                title: "동남아 여행",
                desc: "겨울 한파를 피해 사계절 따뜻한 동남아로",
                price: "164,000원",
              },
              {
                title: "일본·대만·중국 여행",
                desc: "따끈한 온천과 각종 길거리 음식으로",
                price: "145,000원",
              },
              {
                title: "장거리 여행",
                desc: "지구 반대편에서 새해를 맞이해보세요",
                price: "1,372,000원",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
              >
                <div className="h-40 bg-linear-to-br from-orange-200 to-yellow-200"></div>
                <div className="p-4">
                  <h3 className="font-semibold mb-1">{item.title}</h3>
                  <p className="text-sm text-gray-600 mb-2">{item.desc}</p>
                  <p className="text-blue-600 font-semibold">
                    특가 {item.price} 부터
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-4">
            <button className="text-blue-600 font-semibold hover:underline">
              더 보러가기
            </button>
          </div>
        </section>

        {/* 여행사 단독전 섹션 */}
        <section className="mb-8">
          <DraggableScrollContainer className="flex space-x-4 pb-4">
            {[
              { title: "여행사 단독전", desc: "" },
              { title: "빅세일 기간한정", desc: "초특가 전용관" },
              { title: "트립룰렛 이벤트", desc: "지금 돌리면 100% 혜택" },
              { title: "두짓타니 괌", desc: "#멋진수영장 #눈부신해변" },
              { title: "인기 동남아 에어텔", desc: "최대 35% 할인" },
              { title: "명산 여행", desc: "5060이 사랑한 장가계·백두산" },
            ].map((item, idx) => (
              <div
                key={idx}
                className="shrink-0 bg-white rounded-lg shadow-md overflow-hidden min-w-[200px] cursor-pointer hover:shadow-lg transition-shadow"
              >
                <div className="h-32 bg-linear-to-br from-green-200 to-teal-200"></div>
                <div className="p-3">
                  <h3 className="font-semibold text-sm mb-1">{item.title}</h3>
                  {item.desc && (
                    <p className="text-xs text-gray-500">{item.desc}</p>
                  )}
                </div>
              </div>
            ))}
          </DraggableScrollContainer>
        </section>

        {/* 땡처리 특가 섹션 */}
        <section className="mb-8">
          <div className="mb-4">
            <h2 className="text-2xl font-bold mb-2">땡처리 잠깐!</h2>
            <p className="text-gray-600">
              이달의 땡처리 특가 확인하셨나요? 출발임박, 모객부족 등 긴급하게
              판매하는 특가 상품이에요.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                title: "땡처리 동남아",
                tags: "#나트랑 #다낭 #푸꾸옥",
                price: "164,000원",
              },
              {
                title: "땡처리 아시아",
                tags: "#오사카 #후쿠오카 #장가계",
                price: "145,000원",
              },
              {
                title: "땡처리 유럽",
                tags: "#서유럽 #동유럽 #북유럽",
                price: "1,099,000원",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
              >
                <div className="h-40 bg-linear-to-br from-purple-200 to-pink-200"></div>
                <div className="p-4">
                  <h3 className="font-semibold mb-1">{item.title}</h3>
                  <p className="text-xs text-gray-500 mb-2">{item.tags}</p>
                  <p className="text-blue-600 font-semibold">
                    특가 {item.price} 부터
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-4">
            <button className="text-blue-600 font-semibold hover:underline">
              상품 더보기
            </button>
          </div>
        </section>

        {/* 노쇼핑 여행관 등 */}
        <section className="mb-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              {
                title: "노쇼핑 여행관",
                desc: "쇼핑센터 방문 없는 깔끔한 일정",
                price: "145,000원",
              },
              {
                title: "50만원 미만 여행관",
                desc: "제주도보다 싸게 해외로",
                price: "99,000원",
              },
              {
                title: "베스트 후기 여행관",
                desc: "평점 좋은 상품 위주로",
                price: "99,000원",
              },
              {
                title: "자유일정 포함 여행관",
                desc: "나만의 여유를 갖고 여행하세요",
                price: "199,900원",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow cursor-pointer"
              >
                <h3 className="font-semibold text-sm mb-1">{item.title}</h3>
                <p className="text-xs text-gray-500 mb-2">{item.desc}</p>
                <p className="text-blue-600 font-semibold text-sm">
                  특가 {item.price} 부터
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 테마 여행 섹션들 */}
        <section className="mb-8">
          <div className="bg-linear-to-r from-blue-600 to-indigo-600 rounded-lg p-6 mb-6 text-white">
            <h2 className="text-2xl font-bold mb-2">함께 달리는 특별한 도전</h2>
            <p className="text-sm opacity-90">
              다양한 러너들과 해외에서 달리다
            </p>
            <p className="text-sm mt-2 opacity-80">
              2030 세대와 함께 달리는 설레임, 해외에서 개인 최고 기록을 갱신하는
              짜릿함.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                title: "2030 해외 러닝 패키지",
                desc: "도쿄런, 다낭런, 보홀런까지!",
                price: "901,000원",
              },
              {
                title: "해외 마라톤 대회 참가 패키지",
                desc: "개인 최고 기록에 달성하는 특별한 경험",
                price: "3,309,000원",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
              >
                <div className="h-40 bg-linear-to-br from-blue-200 to-indigo-200"></div>
                <div className="p-4">
                  <h3 className="font-semibold mb-1">{item.title}</h3>
                  <p className="text-sm text-gray-600 mb-2">{item.desc}</p>
                  <p className="text-blue-600 font-semibold">
                    {item.price} 부터
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-4">
            <button className="text-blue-600 font-semibold hover:underline">
              더 보러가기
            </button>
          </div>
        </section>

        {/* 인기 여행지 섹션 */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">인기 여행지</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {[
              "🇯🇵 일본 오사카",
              "🇹🇼 대만 타이베이",
              "🇻🇳 베트남 다낭",
              "🇹🇭 태국 방콕",
              "🇵🇭 필리핀 세부",
              "🇲🇾 말레이시아 코타키나발루",
              "🇻🇳 베트남 푸꾸옥",
              "🇲🇵 사이판",
              "🇹🇭 태국 방콕",
              "🇬🇺 괌",
              "🇹🇭 태국 푸켓",
              "🇹🇭 태국 파타야",
            ].map((item, idx) => (
              <button
                key={idx}
                className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow text-left"
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-sm">{item}</span>
                  <span className="text-blue-600 font-bold">Go</span>
                </div>
              </button>
            ))}
          </div>
        </section>
      </main>

      {/* 푸터 */}
      <footer className="bg-gray-800 text-white py-8 mt-auto">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div>
              <h3 className="font-semibold mb-3">고객지원</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-blue-400">
                    문의하기
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-400">
                    이용약관
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-400">
                    개인정보처리방침
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-3">회사정보</h3>
              <p className="text-sm text-gray-400">
                상호명 (주)엑스트라이버
                <br />
                대표 김수권
                <br />
                사업자번호 760-81-00630
                <br />
                고객센터 1644-0971
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-3">앱 다운로드</h3>
              <div className="flex space-x-2">
                <button className="bg-gray-700 px-4 py-2 rounded hover:bg-gray-600 text-sm">
                  App Store
                </button>
                <button className="bg-gray-700 px-4 py-2 rounded hover:bg-gray-600 text-sm">
                  Google Play
                </button>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-4 text-center text-sm text-gray-400">
            <p>&copy; 2024 트립스토어. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* 하단 네비게이션 바 (모바일용) */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 md:hidden z-50">
        <div className="flex justify-around items-center py-2">
          {[
            { name: "홈", icon: "🏠" },
            { name: "검색", icon: "🔍" },
            { name: "여행 비교", icon: "📊" },
            { name: "이벤트·혜택", icon: "🎁" },
            { name: "마이 페이지", icon: "👤" },
          ].map((item, idx) => (
            <button
              key={idx}
              className="flex flex-col items-center py-2 px-3 text-xs hover:text-blue-600 transition-colors"
            >
              <span className="text-lg mb-1">{item.icon}</span>
              <span>{item.name}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
