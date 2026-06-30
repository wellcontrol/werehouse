export default function Home() {
  return (
    <main className="min-h-screen bg-slate-100">
      <div className="max-w-md mx-auto bg-white min-h-screen shadow">

        <div className="bg-blue-700 text-white p-6">
          <h1 className="text-3xl font-bold">
            EMTS
          </h1>

          <p className="mt-1">
            工程物料追蹤平台
          </p>
        </div>

        <div className="p-4">
          <input
            className="w-full rounded-lg border p-3"
            placeholder="🔍 搜尋物料..."
          />
        </div>

        <div className="grid grid-cols-2 gap-3 p-4">

          <div className="rounded-xl bg-blue-100 p-4">
            <div className="text-3xl">📦</div>
            <div className="font-bold">今日到貨</div>
            <div className="text-2xl">3</div>
          </div>

          <div className="rounded-xl bg-green-100 p-4">
            <div className="text-3xl">📤</div>
            <div className="font-bold">今日領料</div>
            <div className="text-2xl">5</div>
          </div>

          <div className="rounded-xl bg-yellow-100 p-4">
            <div className="text-3xl">📊</div>
            <div className="font-bold">庫存品項</div>
            <div className="text-2xl">246</div>
          </div>

          <div className="rounded-xl bg-red-100 p-4">
            <div className="text-3xl">⚠️</div>
            <div className="font-bold">待處理</div>
            <div className="text-2xl">2</div>
          </div>

        </div>

        <div className="px-4 pb-4">
          <h2 className="font-bold text-lg mb-3">
            最近到貨
          </h2>

          <div className="space-y-3">

            <div className="rounded-lg border bg-white p-3">
              <div className="font-semibold">
                PVC管 3/4"
              </div>

              <div className="text-sm text-gray-600">
                數量：100 支
              </div>

              <div className="text-sm text-blue-700">
                📍 1F辦公區
              </div>
            </div>

            <div className="rounded-lg border bg-white p-3">
              <div className="font-semibold">
                SUS316 華司
              </div>

              <div className="text-sm text-gray-600">
                數量：500 個
              </div>

              <div className="text-sm text-blue-700">
                📍 物料架區
              </div>
            </div>

          </div>
        </div>

      </div>
    </main>
  )
}