# Multi-Stage Optimized Dockerfile for ZedNet ZM FastAPI Backend
# For Production deployments in Cloud Run, AWS ECS, or Kubernetes

# Stage 1: Build virtual env and compile dependencies
FROM python:3.10-alpine AS builder

WORKDIR /app

RUN apk add --no-cache gcc musl-dev postgresql-dev libffi-dev

COPY requirements.txt .
RUN python -m venv /opt/venv
ENV PATH="/opt/venv/bin:$PATH"
RUN pip install --no-cache-dir --upgrade pip && \
    pip install --no-cache-dir -r requirements.txt

# Stage 2: Minimal runtime image
FROM python:3.10-alpine AS runner

WORKDIR /app

RUN apk add --no-cache libpq libffi

COPY --from=builder /opt/venv /opt/venv
COPY . .

ENV PATH="/opt/venv/bin:$PATH"
ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1
ENV PORT=8000

# Create a non-privileged system user for maximum security compliance
RUN addgroup -S zednet && adduser -S zednet -G zednet && \
    chown -R zednet:zednet /app
USER zednet

EXPOSE 8000

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
