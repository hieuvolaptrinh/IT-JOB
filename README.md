# IT-JOB

IT-JOB is a recruitment platform for the Vietnamese tech community. Candidates can find jobs by skill or company, apply with a CV and track their applications. Employers review candidates in a separate HR workspace. A community feed brings together posts, comments, articles and company reviews.

The repository contains a **Next.js 15** web client and an **ASP.NET Core 8** REST API. Entity Framework Core stores recruitment data in SQL Server. Cloudinary handles CVs and media uploads.

## Explore the product

| Workspace | Where to start | What to try |
| --- | --- | --- |
| Job search | `/jobs`, `/companies`, `/search` | Open a listing, inspect its required skills and view the company profile. |
| Candidate | `/register`, `/profile`, `/user/applied-jobs` | Create a profile, attach a CV, submit an application and check its status. |
| Employer | `/register/hr`, `/hr/jobs`, `/hr/candidates` | Set up a company, publish an opening and review applicants. |
| Administrator | `/admin/users`, `/admin/company`, `/admin/jobs`, `/admin/blog` | Manage users, companies, job listings and articles. |
| Community | `/home`, `/blog` | Read posts and articles, leave comments and follow companies. |

## How the application works

```mermaid
flowchart LR
    UI["Next.js App Router"] --> Client["TypeScript API client"]
    Client -->|JSON or multipart| API["ASP.NET Core controllers"]
    API --> Services["Application services"]
    Services --> Repos["Repositories and EF Core"]
    Repos --> DB[("SQL Server")]
    Services -->|CVs and media| Media["Cloudinary"]
```

To follow a job listing request through the code, start with the [job client](fe/src/apis/job.api.ts). Its requests go through the [shared HTTP client](fe/src/apis/api.ts) to [JobController](be/ITJOB-BE/Controllers/JobsController.cs). The [job service](be/ITJOB-BE/Services/ServiceImpl/JobService.cs) paginates the results, and the [repository](be/ITJOB-BE/Repositories/RepositoryImpl/JobRepository.cs) loads each job with its company and skills.

An application links one candidate to one job. The [EF Core model](be/ITJOB-BE/Data/ITJobDbContext.cs) uses the pair `(jobId, userId)` as its key. This lets an employer update the status of a specific application while the candidate tracks it from their own account.

The [entity relationship diagram](be/erd.xml) and [use case diagram](be/usecase.xml) open in diagrams.net.

## Run locally

Clone the repository if you do not already have a checkout.

```powershell
git clone https://github.com/hieuvolaptrinh/IT-JOB.git
Set-Location IT-JOB
```

Start both terminals at the repository root. The examples use PowerShell on Windows, SQL Server with Windows authentication and the API’s HTTPS launch profile.

You will need the **.NET 8 SDK**, **Node.js 20 or newer** with npm, a local **SQL Server** instance, a SQL client that supports `GO` batches such as SQL Server Management Studio, and a Cloudinary account for uploads.

### 1. Prepare the database

> [!WARNING]
> The first batch of [be/database.sql](be/database.sql) terminates connections and **drops an existing database named `ITJOB`**. Use a disposable local SQL Server instance. Do not run the full script against a shared server or an existing database.

1. Connect to the intended local instance and run `SELECT @@SERVERNAME AS server_name, DB_ID(N'ITJOB') AS existing_database;`. If the database ID is present, switch to a fresh local instance.
2. Open [be/database.sql](be/database.sql) in the SQL client. Select **from `CREATE Database ITJOB` through the end of the file**, skipping the initial reset batch. Execute only that selection. It creates the schema and loads sample data.
3. Verify the seed data with the following read-only query.

```sql
SELECT COUNT(*) AS job_count FROM ITJOB.dbo.Job;
```

A positive count confirms the sample jobs loaded.

### 2. Configure the API

Create `be/ITJOB-BE/.env` beside the [project file](be/ITJOB-BE/ITJOB-BE.csproj). Adjust the SQL Server name for your instance and replace the two placeholders with local values.

```dotenv
DefaultConnection="Server=localhost;Database=ITJOB;Integrated Security=True;Encrypt=True;TrustServerCertificate=True"
SecretKey=REPLACE_WITH_A_PRIVATE_RANDOM_SIGNING_KEY
Issuer=ITJOB.Local
Audience=ITJOB.Web
AccessTokenExpireMinutes=60
CLOUDINARY_URL=cloudinary://API_KEY:API_SECRET@CLOUD_NAME
```

To generate a local signing key, run `node -p "require('node:crypto').randomBytes(32).toString('hex')"` and copy the result to `SecretKey`. Use your Cloudinary API environment variable for `CLOUDINARY_URL`. The upload service rejects an empty value.

Keep these values in the backend. Both local environment files in this guide are ignored by Git. The SQL certificate setting above is for local development only.

### 3. Start the API

In the first terminal, trust the local development certificate and start the API.

```powershell
Set-Location be/ITJOB-BE
dotnet dev-certs https --trust
dotnet restore
dotnet run --launch-profile https
```

Open [Swagger UI](https://localhost:7030/swagger) to browse endpoints. The [launch profile](be/ITJOB-BE/Properties/launchSettings.json) starts HTTPS on port `7030` and HTTP on `5054`. The API redirects HTTP to HTTPS. Swagger is enabled in Development.

### 4. Start the web app

Create `fe/.env.local` with the API origin only. The client adds the `/api` path.

```dotenv
NEXT_PUBLIC_BE_ENDPOINT=https://localhost:7030
```

Start Next.js in the second terminal.

```powershell
Set-Location fe
npm ci
npm run dev
```

Open [the job listings](http://localhost:3000/jobs). Keep the development server on port `3000` to match the [API’s CORS policy](be/ITJOB-BE/Program.cs). Restart the web server after changing `.env.local`.

## Verify the setup

With the API running, try a read-only request in a new PowerShell window.

```powershell
$jobs = Invoke-RestMethod 'https://localhost:7030/api/Job?PageNumber=1&PageSize=5'
$jobs | Select-Object page, pageSize, totalItems, totalPages
```

Expect page `1`, a page size of `5` and a positive `totalItems` value for a seeded database. To check the UI, compare a job’s title and company with its details in Swagger. The raw API may wrap arrays in `$values`. The web client unwraps them before rendering.

To try the application flow with sample data, use separate browser profiles for a candidate and an employer.

1. Register the employer, set up a company and post a job in [HR jobs](http://localhost:3000/hr/jobs).
2. Register the candidate and apply for that job with a sample CV.
3. Open [HR candidates](http://localhost:3000/hr/candidates) as the employer and accept or reject the application.
4. Refresh [the candidate’s application list](http://localhost:3000/user/applied-jobs) and check the new status.

## API reference

| Operation | Method and route |
| --- | --- |
| Register a candidate or employer | `POST /api/Auth/register-user` or `POST /api/Auth/register-hr` |
| Sign in and renew a session | `POST /api/Auth/login`, `POST /api/Auth/refresh-token` |
| Browse jobs | `GET /api/Job?PageNumber=1&PageSize=5` |
| Filter by keyword | `GET /api/Search?Keyword=developer&PageNumber=1&PageSize=10` |
| View a company | `GET /api/Companies/{id}` |
| Publish a job | `POST /api/Job/{userId}` |
| Upload a CV | `PUT /api/User/{id}/cv` |
| Submit an application | `POST /api/Application` |
| List a candidate’s applications | `GET /api/Application/user/{userId}` |
| List a company’s applications | `GET /api/Application/company/{companyId}` |
| Update an application | `PUT /api/Application/{jobId}/{userId}` |

For authenticated requests, sign in and enter `Bearer <access-token>` in Swagger’s **Authorize** dialog. See the [controllers](be/ITJOB-BE/Controllers) and [request models](be/ITJOB-BE/Dtos/Requests) for the current contract. Some route examples and the default port in the [earlier API notes](be/README.md) differ from this checkout.

## Development checks

| Directory | Command | Purpose |
| --- | --- | --- |
| `be/ITJOB-BE` | `dotnet build` | Compile the API. |
| `fe` | `npm run lint` | Run ESLint. |
| `fe` | `npx tsc --noEmit` | Check TypeScript independently of the build. |
| `fe` | `npm run build` | Build the Next.js client. |

The [Next.js configuration](fe/next.config.ts) skips type and lint errors during builds. Run both checks separately. The [production start script](fe/package.json) uses port `3001`, so a local production preview needs a matching frontend origin in the API’s CORS policy.

## Troubleshooting

- **Requests fail in the browser.** Check that the API opens over HTTPS, the web app runs at `http://localhost:3000`, and the public endpoint has no trailing slash or `/api` suffix.
- **Job results are empty.** Check the database selected by `DefaultConnection`, the seed count and the positive `PageNumber` and `PageSize` query parameters.
- **Upload requests fail.** Verify the backend Cloudinary setting. The API limits the full request body, including multipart overhead, to 10 MiB.
- **Review requests return 404.** The [review client](fe/src/apis/review.api.ts) uses `/api/Reviews`, while the [controller](be/ITJOB-BE/Controllers/ReviewController.cs) exposes `/api/Review`. Use the singular route in Swagger when testing the API directly.
