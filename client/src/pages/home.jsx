import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ProductCarousel from '../components/ProductCarousel'
import PagedProductCarousel from '../components/PagedProductCarousel'
import axios from '../util/axios.customize'
import '../styles/home.css'

function Home() {
  const [user, setUser] = useState(null)
  const [categories, setCategories] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    const userData = localStorage.getItem('user')

    if (userData) {
      setUser(JSON.parse(userData))
    }

    const fetchCategories = async () => {
      try {
        const response = await axios.get('/v1/api/categories')
        if (response?.EC === 0) {
          setCategories(response?.data || [])
        }
      } catch (error) {
        console.error('Error fetching categories:', error)
      }
    }

    fetchCategories()
  }, [navigate])

  const handleLogout = () => {
    if (confirm('Bạn có chắc chắn muốn đăng xuất?')) {
      localStorage.removeItem('access_token')
      localStorage.removeItem('user')
      navigate('/login')
    }
  }

  return (
    <div className="app-shell">
      <header className="sticky top-0 z-50 border-b border-white/60 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <button onClick={() => navigate('/')} className="flex items-center gap-3 text-left">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-linear-to-br from-orange-500 to-rose-500 text-lg font-black text-white shadow-lg shadow-orange-200">
              S
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-orange-600">Shophub</p>
              <p className="text-sm text-slate-500">Trang chủ mua sắm</p>
            </div>
          </button>

          <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-600 md:flex">
            <button onClick={() => navigate('/store')} className="transition hover:text-orange-600">Cửa hàng</button>
            <button onClick={() => navigate('/search')} className="transition hover:text-orange-600">Tìm kiếm</button>
            <button onClick={() => navigate('/store')} className="transition hover:text-orange-600">Khuyến mãi</button>
          </nav>

          <div className="flex items-center gap-3">
            {user ? (
              <>
                <button
                  onClick={() => navigate('/cart')}
                  className="hidden rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-orange-200 hover:bg-orange-50 hover:text-orange-700 sm:inline-flex"
                >
                  Giỏ hàng
                </button>
                <button
                  onClick={() => navigate('/orders')}
                  className="hidden rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-orange-200 hover:bg-orange-50 hover:text-orange-700 sm:inline-flex"
                >
                  Đơn hàng
                </button>
                <button
                  onClick={() => navigate('/profile')}
                  className="hidden rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-orange-200 hover:bg-orange-50 hover:text-orange-700 sm:inline-flex"
                >
                  Hồ sơ
                </button>
                {user.role === 'ADMIN' && (
                  <button
                    onClick={() => navigate('/users')}
                    className="rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-sm font-semibold text-orange-700 transition hover:bg-orange-500 hover:text-white"
                  >
                    Quản trị
                  </button>
                )}
                <button
                  onClick={handleLogout}
                  className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
                >
                  Đăng xuất
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => navigate('/login')}
                  className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-orange-200 hover:bg-orange-50 hover:text-orange-700"
                >
                  Đăng nhập
                </button>
                <button
                  onClick={() => navigate('/register')}
                  className="rounded-full bg-orange-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-500"
                >
                  Tạo tài khoản
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-7xl px-4 py-8 sm:py-12 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="soft-card overflow-hidden rounded-4xl border border-slate-200 bg-white/85 p-8 shadow-[0_20px_60px_rgba(15,23,42,0.12)] sm:p-10">
              <span className="section-label">Mua sắm nổi bật</span>
              <h1 className="page-title mt-4 max-w-3xl text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                Khuyến mãi lớn, sản phẩm mới và hàng bán chạy được đặt ngay trên trang chủ.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                Trải nghiệm giao diện mới gọn hơn, tập trung hơn vào sản phẩm và giúp bạn xem nhanh các bộ sưu tập nổi bật, lọc theo nhu cầu, rồi mở chi tiết chỉ với một chạm.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  onClick={() => navigate('/store')}
                  className="rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  Khám phá cửa hàng
                </button>
                <button
                  onClick={() => navigate('/search')}
                  className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-orange-200 hover:bg-orange-50 hover:text-orange-700"
                >
                  Tìm kiếm & lọc
                </button>
              </div>

              <div className="mt-10 grid gap-3 sm:grid-cols-3">
                {[
                  ['Khuyến mãi', 'Ưu đãi rõ ràng, dễ nhận biết'],
                  ['Mới nhất', 'Sản phẩm cập nhật liên tục'],
                  ['Bán chạy', 'Dữ liệu bán hàng nổi bật']
                ].map(([label, text]) => (
                  <div key={label} className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
                    <p className="text-sm font-bold text-slate-900">{label}</p>
                    <p className="mt-1 text-sm text-slate-500">{text}</p>
                  </div>
                ))}
              </div>
            </div>

            <aside className="soft-card flex flex-col justify-between rounded-4xl border border-slate-200 bg-linear-to-br from-slate-950 via-slate-900 to-orange-700 p-8 text-white shadow-[0_24px_70px_rgba(15,23,42,0.2)]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-orange-200">Nổi bật hôm nay</p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-white">Truy cập nhanh các nhóm sản phẩm quan trọng.</h2>
                <p className="mt-4 text-sm leading-7 text-slate-200">
                  Mở thẳng các phân khúc khuyến mãi, hàng mới và hàng bán chạy để rút ngắn thời gian tìm kiếm.
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  {[
                    ['Khuyến mãi', '/store'],
                    ['Mới nhất', '/store'],
                    ['Bán chạy', '/store'],
                    ['Tìm kiếm', '/search']
                  ].map(([label, path]) => (
                    <button
                      key={label}
                      onClick={() => navigate(path)}
                      className="rounded-2xl border border-white/15 bg-white/10 px-4 py-4 text-left text-sm font-semibold text-white transition hover:bg-white hover:text-slate-950"
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {[
                  ['Danh mục', categories.length || '—'],
                  ['Sẵn sàng mua', '24/7'],
                  ['Trải nghiệm', 'Mượt hơn']
                ].map(([label, value]) => (
                  <div key={label} className="rounded-2xl border border-white/10 bg-white/10 p-4">
                    <p className="text-xs uppercase tracking-[0.22em] text-slate-300">{label}</p>
                    <p className="mt-2 text-2xl font-bold text-white">{value}</p>
                  </div>
                ))}
              </div>
            </aside>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {categories.slice(0, 4).map((category) => (
              <button
                key={category.id}
                onClick={() => navigate(`/store?category=${category.id}`)}
                className="group rounded-3xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-500">Danh mục</p>
                <h3 className="mt-3 text-xl font-bold text-slate-900 transition group-hover:text-orange-600">{category.name}</h3>
                <p className="mt-2 text-sm text-slate-500">Mở danh mục này để xem toàn bộ sản phẩm liên quan.</p>
              </button>
            ))}
          </div>

          <div className="mt-12 space-y-10">
            <ProductCarousel
              title="Sản phẩm khuyến mãi"
              subtitle="Những sản phẩm đang có ưu đãi nổi bật được sắp xếp riêng để bạn xem nhanh và so sánh giá dễ hơn."
              endpoint="/v1/api/products/promoted"
              actionHref="/store"
              actionLabel="Vào cửa hàng"
            />

            <ProductCarousel
              title="Sản phẩm mới nhất"
              subtitle="Cập nhật những mẫu mới vừa lên kệ với hình ảnh rõ hơn, giá và trạng thái tồn kho hiển thị ngay trên card."
              endpoint="/v1/api/products/new"
              actionHref="/search"
              actionLabel="Tìm kiếm thêm"
            />

            <PagedProductCarousel
              title="Top 10 sản phẩm bán chạy nhất"
              subtitle="Xem 10 sản phẩm được mua nhiều nhất theo từng trang ngang, có điều hướng trang ngay dưới dãy sản phẩm."
              endpoint="/v1/api/products/bestsellers"
              pageSize={5}
              topLimit={10}
              actionHref="/store"
              actionLabel="Xem cửa hàng"
            />

            <PagedProductCarousel
              title="Top 10 sản phẩm xem nhiều nhất"
              subtitle="Danh sách được xếp theo lượt xem thực tế, cũng hiển thị theo dạng phân trang ngang để so sánh nhanh hơn."
              endpoint="/v1/api/products/mostviewed"
              pageSize={5}
              topLimit={10}
              actionHref="/store"
              actionLabel="Vào cửa hàng"
            />
          </div>
        </section>
      </main>
    </div>
  )
}

export default Home
