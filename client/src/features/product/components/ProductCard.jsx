import { useNavigate } from "react-router-dom";

function ProductCard({ product }) {
  const navigate = useNavigate();
  const discount = product.discount || 0;
  const originalPrice = product.originalPrice || product.price;
  const displayPrice = product.price;
  const imageSource =
    product?.images?.[0]?.image ||
    product.image ||
    "https://placehold.co/600x600/f8fafc/94a3b8?text=No+Image";

  const handleViewDetail = () => {
    navigate(`/product/${product.slug}`);
  };

  return (
    <article
      className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-2xl"
      onClick={handleViewDetail}
    >
      <div className="relative aspect-square overflow-hidden bg-linear-to-br from-slate-50 via-white to-orange-50/60 p-4">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(251,146,60,0.16),transparent_46%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
        <img
          src={imageSource}
          alt={product.name}
          className="relative z-10 h-full w-full object-contain transition duration-500 group-hover:scale-105"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "https://placehold.co/600x600/f8fafc/94a3b8?text=No+Image";
          }}
        />

        <div className="absolute left-3 top-3 z-20 flex flex-col gap-2">
          {discount > 0 && (
            <span className="rounded-full bg-rose-500 px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">
              -{discount}%
            </span>
          )}
          {product.isNew && (
            <span className="rounded-full bg-sky-500 px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">
              Mới
            </span>
          )}
        </div>

        <div className="absolute right-3 top-3 z-20">
          <span
            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold text-white shadow-sm ${
              product.stock > 0 ? "bg-emerald-500" : "bg-slate-400"
            }`}
          >
            {product.stock > 0 ? `Còn ${product.stock}` : "Hết hàng"}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        {product.category && (
          <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
            {product.category.name}
          </p>
        )}

        <h3 className="mb-2 line-clamp-2 flex-1 text-[15px] font-semibold leading-6 text-slate-900 transition-colors group-hover:text-orange-600">
          {product.name}
        </h3>

        <div className="mb-4 flex items-center gap-2">
          <div className="flex text-sm">
            {[...Array(5)].map((_, i) => (
              <span
                key={i}
                className={`${i < Math.round(product.rating || 0) ? "text-amber-400" : "text-slate-200"}`}
              >
                ★
              </span>
            ))}
          </div>
          <span className="text-xs text-slate-500">{Math.floor(product.sold || 0)} đã bán</span>
        </div>

        <div className="mt-auto">
          <div className="mb-4 flex flex-col">
            <span className="text-xl font-extrabold leading-tight text-rose-600">
              {Number(displayPrice).toLocaleString("vi-VN")}₫
            </span>
            {discount > 0 && (
              <span className="text-sm text-slate-400 line-through">
                {Number(originalPrice).toLocaleString("vi-VN")}₫
              </span>
            )}
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              handleViewDetail();
            }}
            className="w-full rounded-2xl border border-orange-100 bg-orange-50 px-4 py-3 text-sm font-semibold text-orange-700 transition-all duration-200 hover:border-orange-500 hover:bg-orange-500 hover:text-white"
          >
            Xem Chi Tiết
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
