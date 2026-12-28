FROM python:3.13-slim
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY app.py .
EXPOSE 8000
# One worker process, because each process counts for itself. Sixteen threads, so a slow page does not stop /metrics.
CMD ["gunicorn", "--bind=0.0.0.0:8000", "--workers=1", "--threads=16", "--no-control-socket", "app:app"]
