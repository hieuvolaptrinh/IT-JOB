# ITJOB-BE API Documentation

This documentation details the API endpoints, request parameters, and response structures for the ITJOB Backend.

## Base URL

`http://localhost:5000` (Default local development URL)

## Authentication (`api/Auth`)

### Register

- **Endpoint**: `POST /api/Auth/register`
- **Description**: Register a new user account.
- **Request Body**: `RegisterRequest`
  ```json
  {
    "fullName": "string",
    "email": "user@example.com",
    "password": "password123",
    "phone": "0123456789",
    "gender": "string",
    "dateOfBirth": "2023-01-01T00:00:00Z"
  }
  ```
- **Response**:
  ```json
  {
    "success": true,
    "message": "Đăng ký thành công",
    "data": { ...UserResponse }
  }
  ```

### Login

- **Endpoint**: `POST /api/Auth/login`
- **Description**: Authenticate a user.
- **Request Body**: `LoginRequest`
  ```json
  {
    "email": "user@example.com",
    "password": "password123"
  }
  ```
- **Response**:
  ```json
  {
    "success": true,
    "message": "Đăng nhập thành công",
    "data": { ...LoginResponse }
  }
  ```

### Refresh Token

- **Endpoint**: `POST /api/Auth/refresh-token`
- **Description**: Refresh the access token.
- **Request Body**: `RefreshTokenRequest`
  ```json
  {
    "refreshToken": "string"
  }
  ```
- **Response**:
  ```json
  {
    "success": true,
    "message": "Làm mới token thành công",
    "data": { ...LoginResponse }
  }
  ```

## Users (`api/User`)

### Get User Profile

- **Endpoint**: `GET /api/User/{id}`
- **Description**: Get user details by ID.
- **Response**: `UserResponse`

### Update User Profile

- **Endpoint**: `PUT /api/User/{id}`
- **Description**: Update user profile information.
- **Request Body**: `object` (Expected fields similar to User model)
  ```json
  {
    "fullName": "string",
    "phone": "string",
    "gender": "string",
    "dateOfBirth": "datetime",
    "avatar": "string",
    "coverImage": "string",
    "address": "string"
  }
  ```
- **Response**:
  ```json
  {
    "message": "Profile updated successfully",
    "data": { ...UserResponse }
  }
  ```

### Change Password

- **Endpoint**: `POST /api/User/{id}/change-password`
- **Request Body**:
  ```json
  {
    "currentPassword": "string",
    "newPassword": "string"
  }
  ```
- **Response**: `{ "message": "Password changed successfully" }`

### Get User Applications

- **Endpoint**: `GET /api/User/{id}/applications`
- **Query Parameters**: `PageNumber` (int), `PageSize` (int)
- **Response**: `ResponseData<Application>`

### Get User Skills

- **Endpoint**: `GET /api/User/{id}/skills`
- **Response**: `{ "data": [ ...Skill ] }`

### Add User Skill

- **Endpoint**: `POST /api/User/{id}/skills`
- **Request Body**:
  ```json
  {
    "skillId": 1
  }
  ```
- **Response**: `{ "message": "Skill added to user", "userId": 1, "skillId": 1 }`

### Remove User Skill

- **Endpoint**: `DELETE /api/User/{id}/skills/{skillId}`
- **Response**: `204 No Content`

## Jobs (`api/Job`)

### Get All Jobs

- **Endpoint**: `GET /api/Job`
- **Query Parameters**: `PageNumber` (int), `PageSize` (int)
- **Response**: `ResponseData<JobResponse>`

### Get Job by ID

- **Endpoint**: `GET /api/Job/{id}`
- **Response**: `JobResponse`

### Create Job

- **Endpoint**: `POST /api/Job`
- **Request Body**: `JobRequest`
  ```json
  {
    "companyId": 1,
    "title": "string",
    "description": "string",
    "type": "string",
    "quantity": 1,
    "deadline": "datetime",
    "status": "string"
  }
  ```
- **Response**: `JobResponse`

### Update Job

- **Endpoint**: `PUT /api/Job/{id}`
- **Request Body**: `JobRequest`
- **Response**: `JobResponse`

### Delete Job

- **Endpoint**: `DELETE /api/Job/{id}`
- **Response**: `204 No Content`

## Companies (`api/Companies`)

### Get All Companies

- **Endpoint**: `GET /api/Companies`
- **Query Parameters**: `PageNumber` (int), `PageSize` (int)
- **Response**: `ResponseData<Company>`

### Get Company by ID

- **Endpoint**: `GET /api/Companies/{id}`
- **Response**: `Company`

### Create Company

- **Endpoint**: `POST /api/Companies`
- **Request Body**: `CompanyRequest`
  ```json
  {
    "name": "string",
    "avatar": "string",
    "coverImage": "string",
    "nationality": "string",
    "website": "string",
    "description": "string",
    "foundedYear": 2000
  }
  ```
- **Response**: `Company`

### Update Company

- **Endpoint**: `PUT /api/Companies/{id}`
- **Request Body**: `CompanyRequest`
- **Response**: `Company`

### Delete Company

- **Endpoint**: `DELETE /api/Companies/{id}`
- **Response**: `204 No Content`

## Applications (`api/Application`)

### Get All Applications

- **Endpoint**: `GET /api/Application`
- **Query Parameters**: `PageNumber` (int), `PageSize` (int)
- **Response**: `ResponseData<Application>`

## Blog Categories (`api/BlogCategory`)

### Get All Categories

- **Endpoint**: `GET /api/BlogCategory`
- **Response**: `List<BlogCategoryResponse>`

### Get Category by ID

- **Endpoint**: `GET /api/BlogCategory/{id}`
- **Response**: `BlogCategoryResponse`

## Blogs (`api/Blog`)

### Get All Blogs

- **Endpoint**: `GET /api/Blog`
- **Query Parameters**: `PageNumber` (int), `PageSize` (int), `categoryId` (int?)
- **Response**: `ResponseData<BlogResponse>`

### Get Blog by ID

- **Endpoint**: `GET /api/Blog/{id}`
- **Response**: `BlogResponse`

### Create Blog

- **Endpoint**: `POST /api/Blog`
- **Request Body**: `BlogRequest`
  ```json
  {
    "userId": 1,
    "categoryId": 1,
    "title": "string",
    "excerpt": "string",
    "content": "string",
    "readTime": "string",
    "image": "string"
  }
  ```
- **Response**: `BlogResponse`

### Update Blog

- **Endpoint**: `PUT /api/Blog/{id}`
- **Request Body**: `BlogRequest`
- **Response**: `BlogResponse`

### Delete Blog

- **Endpoint**: `DELETE /api/Blog/{id}`
- **Response**: `204 No Content`

## Follows (`api/follows`)

### Toggle Follow

- **Endpoint**: `POST /api/follows`
- **Request Body**: `FollowRequest`
  ```json
  {
    "userId": 1,
    "companyId": 1
  }
  ```
- **Response**: `{ "followed": boolean }`

### Get Follows by User

- **Endpoint**: `GET /api/follows/user/{userId}`
- **Query Parameters**: `PageNumber` (int), `PageSize` (int)
- **Response**: `ResponseData<Follow>`

### Get Follows by Company

- **Endpoint**: `GET /api/follows/company/{companyId}`
- **Query Parameters**: `PageNumber` (int), `PageSize` (int)
- **Response**: `ResponseData<Follow>`

## Posts (`api/Post`)

### Get All Posts

- **Endpoint**: `GET /api/Post`
- **Query Parameters**: `PageNumber` (int), `PageSize` (int)
- **Response**: `ResponseData<PostRespone>`

### Get Post by ID

- **Endpoint**: `GET /api/Post/{id}`
- **Response**: `PostRespone`

### Create Post

- **Endpoint**: `POST /api/Post`
- **Request Body**: `PostRequest`
  ```json
  {
    "content": "string",
    "userId": 1, // Optional
    "companyId": 1 // Optional
  }
  ```
- **Response**: `PostRespone`

### Update Post

- **Endpoint**: `PUT /api/Post/{id}`
- **Request Body**: `PostRequest`
- **Response**: `PostRespone`

### Delete Post

- **Endpoint**: `DELETE /api/Post/{id}`
- **Response**: `204 No Content`

## Reviews (`api/Review`)

### Get Review by ID

- **Endpoint**: `GET /api/Review/{id}`
- **Response**: `{ "success": true, "data": ReviewResponse }`

### Get Reviews by Company

- **Endpoint**: `GET /api/Review/company/{companyId}`
- **Query Parameters**: `PageNumber` (int), `PageSize` (int)
- **Response**: `{ "success": true, "data": ResponseData<ReviewResponse> }`

### Get Reviews by User

- **Endpoint**: `GET /api/Review/user/{userId}`
- **Query Parameters**: `PageNumber` (int), `PageSize` (int)
- **Response**: `{ "success": true, "data": ResponseData<ReviewResponse> }`

### Create Review

- **Endpoint**: `POST /api/Review`
- **Request Body**: `CreateReviewRequest`
  ```json
  {
    "rating": 5,
    "comment": "string",
    "companyId": 1
  }
  ```
- **Response**: `{ "success": true, "message": "...", "data": ReviewResponse }`

### Update Review

- **Endpoint**: `PUT /api/Review/{id}`
- **Request Body**: `UpdateReviewRequest`
  ```json
  {
    "rating": 5,
    "comment": "string"
  }
  ```
- **Response**: `{ "success": true, "message": "...", "data": ReviewResponse }`

### Delete Review

- **Endpoint**: `DELETE /api/Review/{id}`
- **Response**: `{ "success": true, "message": "..." }`

## Skills (`api/skills`)

### Get All Skills

- **Endpoint**: `GET /api/skills`
- **Query Parameters**: `PageNumber` (int), `PageSize` (int)
- **Response**: `ResponseData<Skill>`

### Create Skill

- **Endpoint**: `POST /api/skills`
- **Request Body**: `SkillRequest`
  ```json
  {
    "name": "string"
  }
  ```
- **Response**: `Skill`

### Update Skill

- **Endpoint**: `PUT /api/skills/{id}`
- **Request Body**: `SkillRequest`
- **Response**: `Skill`

### Delete Skill

- **Endpoint**: `DELETE /api/skills/{id}`
- **Response**: `204 No Content`

---

## Data Models (DTOs)

### UserResponse

```json
{
  "id": 0,
  "fullName": "string",
  "email": "string",
  "phone": "string",
  "gender": "string",
  "dateOfBirth": "datetime",
  "avatar": "string",
  "coverImage": "string",
  "address": "string",
  "role": "string"
}
```

### LoginResponse

```json
{
  "accessToken": "string",
  "refreshToken": "string",
  "user": { ...UserResponse }
}
```

### JobResponse

```json
{
  "id": 0,
  "title": "string",
  "type": "string",
  "status": "string",
  "quantity": 0,
  "deadline": "datetime",
  "createdAt": "datetime"
}
```

### Company

```json
{
  "id": 0,
  "name": "string",
  "avatar": "string",
  "coverImage": "string",
  "nationality": "string",
  "website": "string",
  "description": "string",
  "foundedYear": 0
}
```

### BlogResponse

```json
{
  "id": 0,
  "title": "string",
  "excerpt": "string",
  "content": "string",
  "readTime": "string",
  "image": "string",
  "author": "string",
  "category": "string",
  "date": "datetime",
  "createdAt": "datetime",
  "updatedAt": "datetime"
}
```

### PostRespone

```json
{
  "id": 0,
  "content": "string",
  "createdAt": "datetime",
  "updatedAt": "datetime",
  "user": {
    "id": 0,
    "fullName": "string",
    "avatar": "string"
  },
  "company": {
    "id": 0,
    "name": "string",
    "avatar": "string",
    "address": "string"
  },
  "interaction": {
    "id": 0,
    "totalLikes": 0,
    "totalComments": 0
  }
}
```

### ReviewResponse

```json
{
  "id": 0,
  "userId": 0,
  "userName": "string",
  "userAvatar": "string",
  "companyId": 0,
  "companyName": "string",
  "rating": 0,
  "comment": "string",
  "createdAt": "datetime",
  "updatedAt": "datetime"
}
```

### ResponseData<T>

```json
{
  "page": 0,
  "pageSize": 0,
  "totalItems": 0,
  "totalPages": 0,
  "data": [ ...T ]
}
```
