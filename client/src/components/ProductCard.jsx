import { useNavigate } from 'react-router-dom'

function ProductCard({ product }) {
  const navigate = useNavigate()
  const discount = product.discount || 0
  const originalPrice = product.originalPrice || product.price
  const displayPrice = product.price

  const handleViewDetail = () => {
    navigate(`/product/${product.slug}`)
  }

  return (
    <div 
      className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer group flex flex-col h-full"
      onClick={handleViewDetail}
    >
      {/* Image Container */}
      <div className="relative overflow-hidden bg-gray-50 aspect-square flex items-center justify-center p-4">
        {/* Placeholder gradient background if image broken */}
        <div className="absolute inset-0 bg-gradient-to-tr from-gray-100 to-gray-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <img
          src={product.image || 'https://placehold.co/300x300/f3f4f6/a1a1aa?text=Image'}
          alt={product.name}
          className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500 z-10"
          onError={(e) => {
            e.target.onerror = null; 
            e.target.src = 'https://placehold.co/300x300/f3f4f6/a1a1aa?text=No+Image'
          }}
        />
        
        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-2 z-20">
          {discount > 0 && (
            <span className="bg-red-500 text-white px-2 py-1 rounded-md text-xs font-bold shadow-sm">
              -{discount}%
            </span>
          )}
          {product.isNew && (
            <span className="bg-blue-500 text-white px-2 py-1 rounded-md text-xs font-bold shadow-sm">
              Mới
            </span>
          )}
        </div>

        {/* Stock Info */}
        <div className="absolute top-2 right-2 z-20">
          <span className={`px-2 py-1 rounded-md text-xs font-bold text-white shadow-sm ${
            product.stock > 0 ? 'bg-emerald-500' : 'bg-gray-400'
          }`}>
            {product.stock > 0 ? `Còn ${product.stock}` : 'Hết hàng'}
          </span>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4 flex flex-col flex-1">
        {/* Category */}
        {product.category && (
          <p className="text-xs text-gray-500 mb-1.5 uppercase font-medium tracking-wider">
            {product.category.name}
          </p>
        )}

        {/* Name */}
        <h3 className="text-base font-medium text-gray-800 mb-2 line-clamp-2 group-hover:text-red-600 transition-colors flex-1">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex text-sm">
            {[...Array(5)].map((_, i) => (
              <span key={i} className={`${i < Math.round(product.rating || 0) ? 'text-yellow-400' : 'text-gray-200'}`}>
                ★
              </span>
            ))}
          </div>
          <span className="text-xs text-gray-500">({Math.floor(product.sold || 0)} đã bán)</span>
        </div>

        {/* Price & Action */}
        <div className="mt-auto">
          <div className="flex flex-col mb-3">
            <span className="text-lg font-bold text-red-600 leading-tight">
              {Number(displayPrice).toLocaleString('vi-VN')}₫
            </span>
            {discount > 0 && (
              <span className="text-sm text-gray-400 line-through">
                {Number(originalPrice).toLocaleString('vi-VN')}₫
              </span>
            )}
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleViewDetail();
            }}
            className="w-full bg-red-50 hover:bg-red-500 text-red-600 hover:text-white font-medium py-2 rounded-lg transition-all duration-200 border border-red-100 hover:border-red-500 shadow-sm"
          >
            Xem Chi Tiết
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
