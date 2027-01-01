// 沒有實際截圖的作品，卡片用名稱代替封面，不放假圖
export function CoverPlaceholder({ name }: { name: string }) {
  return (
    <span aria-hidden="true" className="dot-grid absolute inset-0 flex items-center justify-center px-6 text-center text-2xl font-semibold tracking-tight text-white">
      {name}
    </span>
  );
}
