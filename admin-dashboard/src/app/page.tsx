'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function Home() {
  const router = useRouter()

  useEffect(() => {
    // 自动跳转到管理后台
    router.push('/admin/dashboard')
  }, [router])

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4">软考助手管理后台</h1>
        <p className="text-gray-600">正在跳转到管理界面...</p>
      </div>
    </div>
  )
}
