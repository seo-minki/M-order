import { CategoryOptions } from "@/types/menu";

export async function fetchMenu(): Promise<{ result: CategoryOptions[] }> {
  // 서버(빌드 시 사전 렌더링)에서는 자기 자신의 API를 호출할 수 없으므로 데이터를 직접 읽는다.
  if (typeof window === "undefined") {
    const { default: menu } = await import("@/app/api/menu/dummy.json");
    return { result: menu };
  }

  const response = await fetch("/api/menu");
  return response.json();
}
