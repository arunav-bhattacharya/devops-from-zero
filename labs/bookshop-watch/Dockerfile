FROM python:3.13-slim
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY app.py shop_metrics.py ./
EXPOSE 8000
# One worker process, because each process counts for itself. Eight threads, so a slow payment does not stop /metrics.
CMD ["gunicorn", "--bind=0.0.0.0:8000", "--workers=1", "--threads=8", "--no-control-socket", "app:app"]
