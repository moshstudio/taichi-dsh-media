export class ApiError extends Error {
  code?: string

  constructor(message: string, code?: string) {
    super(message)
    this.name = 'ApiError'
    this.code = code
  }
}

export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`/api/taichi-dsh-media${path}`, {
    cache: 'no-store',
    ...init,
    headers: {
      ...(init?.body ? { 'content-type': 'application/json' } : {}),
      ...(init?.headers || {})
    }
  })
  const body = await response.json() as T & { error?: string, code?: string }
  if (!response.ok || body.error) throw new ApiError(body.error || `请求失败（${response.status}）`, body.code)
  return body
}
