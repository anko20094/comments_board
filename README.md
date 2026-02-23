# Comments Board

Simple Rails app for creating, searching, and deleting comments with Turbo updates.

## Stack

- Ruby on Rails 8.1
- SQLite
- Hotwire (Turbo + Stimulus)
- Tailwind CSS

## Features

- Create comments with validations:
  - `author` is required, minimum 15 chars
  - `content` is required, maximum 250 chars
- Delete comments
- Search comments by author/content (`LIKE` match)
- Live UI updates via Turbo Streams broadcast

## Local Setup

1. Install dependencies:

```bash
bundle install
```

2. Prepare database:

```bash
bin/rails db:prepare
```

3. Start app:

```bash
bin/dev
```

4. Open:

`http://localhost:3000/comments`

## Useful Commands

Run tests:

```bash
bin/rails test
```

Run linter:

```bash
bin/rubocop
```

Run security checks:

```bash
bin/brakeman
bin/bundler-audit
```

## Deployment

This project includes Kamal config (`config/deploy.yml`) and Dockerfile for containerized deployment.
