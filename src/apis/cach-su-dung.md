# Hướng Dẫn Sử Dụng API

## 📁 Cấu trúc folder

```
src/apis/
├── api.ts              # Các hàm API chung (GET, POST, PUT, DELETE, PATCH)
├── index.ts            # Export tất cả APIs
├── company.api.ts      # APIs cho Company
├── auth.api.ts         # APIs cho Authentication
├── job.api.ts          # APIs cho Job
├── blog.api.ts         # APIs cho Blog
├── post.api.ts         # APIs cho Post
└── review.api.ts       # APIs cho Review
```

---

## 🚀 Cách sử dụng cơ bản

### 1. Import API

```typescript
// Import một API cụ thể
import { companyApi } from '@/apis';

// Hoặc import nhiều APIs
import { companyApi, authApi, jobApi } from '@/apis';
```

### 2. Gọi API không cần authentication

```typescript
// Lấy danh sách công ty (trang 1, 10 items)
const response = await companyApi.getAll(1, 10);

console.log(response.data);        // Mảng các công ty
console.log(response.totalItems);  // Tổng số công ty
console.log(response.totalPages);  // Tổng số trang
console.log(response.page);        // Trang hiện tại
console.log(response.pageSize);    // Số items mỗi trang
```

### 3. Gọi API có authentication

```typescript
// Đăng nhập trước để lấy token
const loginResponse = await authApi.login({
  email: 'user@example.com',
  password: 'password123',
});

const token = loginResponse.data.accessToken;

// Sử dụng token để gọi API
const response = await companyApi.getAll(1, 10, token);
```

---

## 📝 Ví dụ thực tế

### Ví dụ 1: Hiển thị danh sách công ty (Client Component)

```typescript
'use client';

import { useEffect, useState } from 'react';
import { companyApi } from '@/apis';
import type { Company } from '@/types/api.type';

export function CompanyList() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchCompanies() {
      try {
        setLoading(true);
        const response = await companyApi.getAll(1, 10);
        setCompanies(response.data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Có lỗi xảy ra');
      } finally {
        setLoading(false);
      }
    }

    fetchCompanies();
  }, []);

  if (loading) return <div>Đang tải...</div>;
  if (error) return <div>Lỗi: {error}</div>;

  return (
    <div>
      <h2>Danh sách công ty</h2>
      {companies.map((company) => (
        <div key={company.id}>
          <h3>{company.name}</h3>
          <p>{company.description}</p>
        </div>
      ))}
    </div>
  );
}
```

### Ví dụ 2: Đăng nhập và lưu token

```typescript
'use client';

import { useState } from 'react';
import { authApi } from '@/apis';

export function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      setLoading(true);
      
      // Gọi API đăng nhập
      const response = await authApi.login({ email, password });
      
      // Lưu token vào localStorage
      localStorage.setItem('accessToken', response.data.accessToken);
      localStorage.setItem('refreshToken', response.data.refreshToken);
      
      // Lưu thông tin user
      localStorage.setItem('user', JSON.stringify(response.data.user));
      
      alert('Đăng nhập thành công!');
      
      // Redirect hoặc reload page
      window.location.href = '/dashboard';
      
    } catch (error) {
      alert('Đăng nhập thất bại: ' + (error instanceof Error ? error.message : 'Lỗi không xác định'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        required
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Mật khẩu"
        required
      />
      <button type="submit" disabled={loading}>
        {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
      </button>
    </form>
  );
}
```

### Ví dụ 3: Tạo công ty mới (cần authentication)

```typescript
'use client';

import { useState } from 'react';
import { companyApi } from '@/apis';

export function CreateCompanyForm() {
  const [name, setName] = useState('');
  const [website, setWebsite] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      setLoading(true);
      
      // Lấy token từ localStorage
      const token = localStorage.getItem('accessToken');
      
      if (!token) {
        alert('Vui lòng đăng nhập trước!');
        return;
      }
      
      // Gọi API tạo công ty
      const response = await companyApi.create(
        {
          name,
          website,
        },
        token
      );
      
      alert('Tạo công ty thành công!');
      console.log('Công ty mới:', response.data);
      
      // Reset form
      setName('');
      setWebsite('');
      
    } catch (error) {
      alert('Tạo công ty thất bại: ' + (error instanceof Error ? error.message : 'Lỗi không xác định'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Tên công ty"
        required
      />
      <input
        type="url"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        placeholder="Website"
      />
      <button type="submit" disabled={loading}>
        {loading ? 'Đang tạo...' : 'Tạo công ty'}
      </button>
    </form>
  );
}
```

### Ví dụ 4: Phân trang

```typescript
'use client';

import { useState, useEffect } from 'react';
import { companyApi } from '@/apis';
import type { Company } from '@/types/api.type';

export function CompanyListWithPagination() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const pageSize = 10;

  useEffect(() => {
    async function fetchCompanies() {
      try {
        setLoading(true);
        const response = await companyApi.getAll(currentPage, pageSize);
        
        setCompanies(response.data);
        setTotalPages(response.totalPages);
      } catch (error) {
        console.error('Lỗi:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchCompanies();
  }, [currentPage]);

  return (
    <div>
      {loading ? (
        <div>Đang tải...</div>
      ) : (
        <>
          <div>
            {companies.map((company) => (
              <div key={company.id}>{company.name}</div>
            ))}
          </div>

          <div className="pagination">
            <button
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
            >
              Trang trước
            </button>
            
            <span>Trang {currentPage} / {totalPages}</span>
            
            <button
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
            >
              Trang sau
            </button>
          </div>
        </>
      )}
    </div>
  );
}
```

### Ví dụ 5: Tìm kiếm công ty

```typescript
'use client';

import { useState } from 'react';
import { companyApi } from '@/apis';
import type { Company } from '@/types/api.type';

export function CompanySearch() {
  const [keyword, setKeyword] = useState('');
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      setLoading(true);
      const response = await companyApi.search(keyword, 1, 20);
      setCompanies(response.data);
    } catch (error) {
      console.error('Lỗi tìm kiếm:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <form onSubmit={handleSearch}>
        <input
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="Tìm kiếm công ty..."
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Đang tìm...' : 'Tìm kiếm'}
        </button>
      </form>

      <div>
        {companies.map((company) => (
          <div key={company.id}>{company.name}</div>
        ))}
      </div>
    </div>
  );
}
```

### Ví dụ 6: Server Component (Next.js)

```typescript
// app/companies/page.tsx
import { companyApi } from '@/apis';

export default async function CompaniesPage() {
  // Gọi API trực tiếp trong Server Component
  // Next.js tự động cache kết quả
  const response = await companyApi.getAll(1, 10);

  return (
    <div>
      <h1>Danh sách công ty</h1>
      {response.data.map((company) => (
        <div key={company.id}>
          <h2>{company.name}</h2>
          <p>{company.description}</p>
        </div>
      ))}
    </div>
  );
}
```

### Ví dụ 7: Custom Hook để quản lý token

```typescript
// hooks/useAuth.ts
import { useState, useEffect } from 'react';

export function useAuth() {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    // Lấy token từ localStorage khi component mount
    const savedToken = localStorage.getItem('accessToken');
    const savedUser = localStorage.getItem('user');
    
    if (savedToken) setToken(savedToken);
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  const logout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  };

  return { token, user, logout };
}

// Sử dụng trong component
import { useAuth } from '@/hooks/useAuth';
import { jobApi } from '@/apis';

export function CreateJobForm() {
  const { token } = useAuth();

  const handleSubmit = async (data: any) => {
    if (!token) {
      alert('Vui lòng đăng nhập!');
      return;
    }

    const response = await jobApi.create(data, token);
    console.log('Job created:', response.data);
  };

  // ...
}
```

---

## 📚 Danh sách tất cả APIs

### Company API
```typescript
companyApi.getAll(pageNumber, pageSize, token?)
companyApi.getById(id, token?)
companyApi.create(data, token)
companyApi.update(id, data, token)
companyApi.delete(id, token)
companyApi.search(keyword, pageNumber, pageSize, token?)
```

### Auth API
```typescript
authApi.register(data)
authApi.login(data)
authApi.refreshToken(refreshToken)
authApi.logout(token)
authApi.getCurrentUser(token)
```

### Job API
```typescript
jobApi.getAll(pageNumber, pageSize, token?)
jobApi.getById(id, token?)
jobApi.getByCompany(companyId, pageNumber, pageSize, token?)
jobApi.create(data, token)
jobApi.update(id, data, token)
jobApi.delete(id, token)
jobApi.search(keyword, pageNumber, pageSize, token?)
```

### Blog API
```typescript
blogApi.getAll(pageNumber, pageSize, token?)
blogApi.getById(id, token?)
blogApi.getByCategory(categoryId, pageNumber, pageSize, token?)
blogApi.create(data, token)
blogApi.update(id, data, token)
blogApi.delete(id, token)
blogApi.search(keyword, pageNumber, pageSize, token?)
```

### Post API
```typescript
postApi.getAll(pageNumber, pageSize, token?)
postApi.getById(id, token?)
postApi.getByUser(userId, pageNumber, pageSize, token?)
postApi.getByCompany(companyId, pageNumber, pageSize, token?)
postApi.create(data, token)
postApi.update(id, data, token)
postApi.delete(id, token)
postApi.like(id, token)
postApi.unlike(id, token)
```

### Review API
```typescript
reviewApi.getAll(pageNumber, pageSize, token?)
reviewApi.getById(id, token?)
reviewApi.getByCompany(companyId, pageNumber, pageSize, token?)
reviewApi.getByUser(userId, pageNumber, pageSize, token)
reviewApi.create(data, token)
reviewApi.update(id, data, token)
reviewApi.delete(id, token)
```

---

## 🔧 Xử lý lỗi

```typescript
try {
  const response = await companyApi.getAll(1, 10);
  console.log(response.data);
} catch (error) {
  if (error instanceof Error) {
    console.error('Lỗi:', error.message);
    
    // Xử lý các loại lỗi khác nhau
    if (error.message.includes('401')) {
      // Token hết hạn, redirect đến trang login
      window.location.href = '/login';
    } else if (error.message.includes('404')) {
      // Không tìm thấy
      alert('Không tìm thấy dữ liệu');
    } else {
      // Lỗi khác
      alert('Có lỗi xảy ra: ' + error.message);
    }
  }
}
```

---

## 💡 Tips

1. **Lưu token an toàn**: Nên lưu token trong `httpOnly cookie` thay vì `localStorage` để bảo mật hơn
2. **Refresh token**: Khi token hết hạn, sử dụng `authApi.refreshToken()` để lấy token mới
3. **Loading state**: Luôn có loading state khi gọi API để UX tốt hơn
4. **Error handling**: Xử lý lỗi đầy đủ để người dùng biết chuyện gì đang xảy ra
5. **TypeScript**: Sử dụng types từ `@/types/api.type` để có autocomplete và type safety
