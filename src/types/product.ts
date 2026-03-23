// src/types/product.ts
export interface Product {
  id: string;           // 품번 (예: 'FK-TOP-001')
  name: string;         // 상품명
  image: string;        // 이미지 경로 (public/ 하위)
  price: number;        // 판매가 (원)
  originalPrice?: number; // 정가 (할인 전)
  sizes: string[];      // 사용 가능 사이즈 목록
  colors: ColorOption[];// 색상 옵션
  material: string;     // 소재
  description: string;  // 상품 설명
  tags?: string[];      // 추가 태그 (예: '신상품', '베스트')
}

export interface ColorOption {
  name: string;   // 색상 이름 (예: '네이비')
  hex: string;    // 헥스 코드 (예: '#1e3a5f')
}
